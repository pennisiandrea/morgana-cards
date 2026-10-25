import { LitElement, html, nothing, svg } from 'lit';

import { formatWindow, MAX_WINDOW_MS, MIN_WINDOW_MS, normalizeGraphConfig } from './config.js';
import {
  chooseStatisticsPeriod,
  decimateMinMax,
  decimateRanges,
  fetchOptimizedGraphHistory,
  isBooleanState,
  mergeCurrentState,
  statePoint,
} from './history.js';
import { graphStyle } from './style.js';
import './editor.js';

const Y_TICK_COUNT = 5;
const PREFETCH_WINDOWS = 1;
const PREFETCH_THRESHOLD = 0.5;
const FUTURE_PADDING_FRACTION = 0.1;
const AXIS_EDGE_PADDING = 4;
const AXIS_TITLE_LABEL_GAP = 8;
const AXIS_TICK_GAP = 8;
const DEFAULT_CURSOR_VALUE_GAP = 30;
const CURSOR_VALUE_EXTRA_GAP = 10;
let graphId = 0;

function clamp(value, minimum, maximum) {
  return Math.min(maximum, Math.max(minimum, value));
}

function isBooleanEntity(entityId, state) {
  if (isBooleanState(state?.state)) return true;
  return ['binary_sensor', 'input_boolean', 'switch'].includes(entityId.split('.')[0]);
}

function distributeLabels(entries, top, bottom, gap = 14) {
  if (!entries.length) return entries;
  const sorted = entries.map((entry) => ({ ...entry, labelY: clamp(entry.y, top, bottom) }))
    .sort((left, right) => left.labelY - right.labelY);
  for (let index = 1; index < sorted.length; index += 1) {
    sorted[index].labelY = Math.max(sorted[index].labelY, sorted[index - 1].labelY + gap);
  }
  if (sorted.at(-1).labelY > bottom) {
    sorted.at(-1).labelY = bottom;
    for (let index = sorted.length - 2; index >= 0; index -= 1) {
      sorted[index].labelY = Math.min(sorted[index].labelY, sorted[index + 1].labelY - gap);
    }
  }
  if (sorted[0].labelY < top) {
    const shift = top - sorted[0].labelY;
    sorted.forEach((entry) => { entry.labelY += shift; });
  }
  return sorted;
}

export class MoGraph extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    _history: { state: true },
    _loading: { state: true },
    _error: { state: true },
    _size: { state: true },
    _durationMs: { state: true },
    _viewEnd: { state: true },
    _followNow: { state: true },
    _cursorTime: { state: true },
    _axisMetrics: { state: true },
    _statisticsRanges: { state: true },
    _cursorValueGap: { state: true },
  };

  static styles = graphStyle;

  static async getConfigElement() {
    return document.createElement('mo-graph-editor');
  }

  constructor() {
    super();
    this._history = {};
    this._statisticsRanges = {};
    this._statisticsEntities = new Set();
    this._cursorValueGap = DEFAULT_CURSOR_VALUE_GAP;
    this._loading = false;
    this._error = undefined;
    this._size = { width: 600, height: 280 };
    this._durationMs = 24 * 60 * 60 * 1000;
    this._viewEnd = Date.now();
    this._followNow = true;
    this._cursorTime = undefined;
    this._cursorRatio = undefined;
    this._axisMetrics = {
      leftGutter: 0,
      leftTitleX: 20,
      rightGutter: 0,
      rightTitleInset: 20,
    };
    this._requestVersion = 0;
    this._historyStarted = false;
    this._loadedStart = undefined;
    this._loadedEnd = undefined;
    this._loadedResolutionMs = undefined;
    this._clipId = `mo-graph-clip-${++graphId}`;
  }

  setConfig(config) {
    const normalized = normalizeGraphConfig(config);
    this._requestVersion += 1;
    const resetWindow = !this.config || normalized.timeWindowMs !== this.config.timeWindowMs;
    this.config = normalized;
    if (resetWindow) {
      this._durationMs = normalized.timeWindowMs;
      this._viewEnd = Date.now();
      this._followNow = true;
      this._cursorTime = undefined;
      this._cursorRatio = undefined;
    }
    this._loadedStart = undefined;
    this._loadedEnd = undefined;
    this._loadedResolutionMs = undefined;
    this._statisticsRanges = {};
    this._statisticsEntities = new Set();
    this._historyStarted = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this._clockTimer = window.setInterval(() => this._advanceLiveWindow(), 30000);
    if (this.hasUpdated) queueMicrotask(() => this._observeStage());
  }

  firstUpdated() {
    this._observeStage();
    this._observeAxes();
  }

  _observeStage() {
    const stage = this.renderRoot.querySelector('.graph-stage');
    if (!stage) return;
    const updateSize = (width, height) => {
      const roundedWidth = Math.round(width);
      const roundedHeight = Math.round(height);
      if (
        roundedWidth > 0
        && roundedHeight > 0
        && (roundedWidth !== this._size.width || roundedHeight !== this._size.height)
      ) {
        this._size = { width: roundedWidth, height: roundedHeight };
      }
    };
    const bounds = stage.getBoundingClientRect();
    updateSize(bounds.width, bounds.height);
    this._resizeObserver?.disconnect();
    this._resizeObserver = new ResizeObserver(([entry]) => {
      updateSize(entry.contentRect.width, entry.contentRect.height);
    });
    this._resizeObserver.observe(stage);
  }

  disconnectedCallback() {
    this._resizeObserver?.disconnect();
    this._axisResizeObserver?.disconnect();
    window.clearInterval(this._clockTimer);
    super.disconnectedCallback();
  }

  updated(changedProperties) {
    const oldHass = changedProperties.get('hass');
    if (changedProperties.has('hass') && oldHass && this._historyStarted && this._followNow) {
      this._ingestLiveStates(oldHass);
    }
    if (
      (changedProperties.has('hass') || changedProperties.has('config'))
      && this.hass
      && this.config
      && !this._historyStarted
    ) {
      this._historyStarted = true;
      this._ensureHistory(true);
    }
    this._measureAxes();
    this._measureCursorValueGap();
    if (changedProperties.has('config')) this._observeAxes();
    if (
      (changedProperties.has('_size') || changedProperties.has('_axisMetrics'))
      && this._historyStarted
      && !this._loading
      && !this._hasLoadedRange()
    ) {
      this._ensureHistory();
    }
  }

  shouldUpdate(changedProperties) {
    if (!changedProperties.has('hass') || changedProperties.size > 1) return true;
    const oldHass = changedProperties.get('hass');
    if (!oldHass || !this.config) return true;
    return this.config.entities.some(({ entity }) => oldHass.states?.[entity] !== this.hass?.states?.[entity]);
  }

  get _viewStart() {
    return this._viewEnd - this._durationMs;
  }

  get _futurePaddingMs() {
    return this._followNow ? this._durationMs * FUTURE_PADDING_FRACTION : 0;
  }

  get _axisDurationMs() {
    return this._durationMs + this._futurePaddingMs;
  }

  get _isAtPresent() {
    return this._followNow;
  }

  get _plotWidth() {
    const layout = this._layout;
    return Math.max(1, layout.right - layout.left);
  }

  get _targetResolutionMs() {
    return this._durationMs / this._plotWidth;
  }

  get _statisticsPeriod() {
    return this.config?.optimize_data
      ? chooseStatisticsPeriod(this._targetResolutionMs)
      : undefined;
  }

  get _desiredResolutionMs() {
    if (!this.config?.optimize_data) return 0;
    return this._statisticsPeriod?.milliseconds ?? this._targetResolutionMs;
  }

  get _layout() {
    const width = Math.max(240, this._size.width);
    const height = Math.max(120, this._size.height);
    const compact = width < 500;
    const left = Math.max(compact ? 76 : 88, this._axisMetrics.leftGutter);
    const rightMargin = this.config?.right_axis
      ? Math.max(compact ? 76 : 88, this._axisMetrics.rightGutter)
      : 16;
    const right = width - rightMargin;
    const top = 12;
    const bottom = Math.max(top + 40, height - 40);
    return {
      width,
      height,
      left,
      right: Math.max(left + 40, right),
      top,
      bottom,
      leftTitleX: this._axisMetrics.leftTitleX,
      rightTitleX: width - this._axisMetrics.rightTitleInset,
    };
  }

  _measureAxes() {
    const textWidth = (selector) => Math.max(0, ...[...this.renderRoot.querySelectorAll(selector)]
      .map((element) => element.getComputedTextLength?.() ?? 0)
      .filter(Number.isFinite));
    const titleThickness = (selector) => {
      const title = this.renderRoot.querySelector(selector);
      const height = title?.getBBox?.().height ?? 0;
      return Number.isFinite(height) ? height : 0;
    };
    const leftTitleThickness = titleThickness('.left-axis-title');
    if (!leftTitleThickness) return;
    const leftTitleX = AXIS_EDGE_PADDING + (leftTitleThickness / 2);
    const leftGutter = leftTitleX
      + (leftTitleThickness / 2)
      + AXIS_TITLE_LABEL_GAP
      + textWidth('.left-axis-label')
      + AXIS_TICK_GAP;
    const rightTitleThickness = titleThickness('.right-axis-title');
    const rightTitleInset = rightTitleThickness
      ? AXIS_EDGE_PADDING + (rightTitleThickness / 2)
      : 20;
    const rightGutter = rightTitleThickness
      ? rightTitleInset
        + (rightTitleThickness / 2)
        + AXIS_TITLE_LABEL_GAP
        + textWidth('.right-axis-label')
        + AXIS_TICK_GAP
      : 0;
    const next = {
      leftGutter: Math.ceil(leftGutter),
      leftTitleX: Math.ceil(leftTitleX),
      rightGutter: Math.ceil(rightGutter),
      rightTitleInset: Math.ceil(rightTitleInset),
    };
    if (Object.keys(next).some((key) => next[key] !== this._axisMetrics[key])) {
      this._axisMetrics = next;
    }
  }

  _observeAxes() {
    this._axisResizeObserver ??= new ResizeObserver(() => this._measureAxes());
    this._axisResizeObserver.disconnect();
    this.renderRoot.querySelectorAll('.axis-label, .axis-title')
      .forEach((element) => this._axisResizeObserver.observe(element));
  }

  _measureCursorValueGap() {
    const heights = [...this.renderRoot.querySelectorAll('.cursor-value-label')]
      .map((element) => element.getBBox?.().height ?? 0)
      .filter((height) => Number.isFinite(height) && height > 0);
    if (!heights.length) return;
    const next = Math.ceil(Math.max(...heights) + CURSOR_VALUE_EXTRA_GAP);
    if (next !== this._cursorValueGap) this._cursorValueGap = next;
  }

  _hasLoadedRange(startTime = this._viewStart, endTime = this._viewEnd) {
    return Number.isFinite(this._loadedStart)
      && Number.isFinite(this._loadedEnd)
      && Number.isFinite(this._loadedResolutionMs)
      && this._loadedStart <= startTime
      && this._loadedEnd >= endTime
      && this._loadedResolutionMs <= this._desiredResolutionMs;
  }

  _needsPrefetch() {
    if (!this._hasLoadedRange()) return false;
    const threshold = this._durationMs * PREFETCH_THRESHOLD;
    const leftRemaining = this._viewStart - this._loadedStart;
    const rightRemaining = this._loadedEnd - this._viewEnd;
    return leftRemaining < threshold || (!this._followNow && rightRemaining < threshold);
  }

  _ensureHistory(force = false) {
    const covered = !force && this._hasLoadedRange();
    if (!covered) {
      this._loadHistory(false);
    } else {
      this._loading = false;
      this._error = undefined;
      if (this._needsPrefetch()) this._loadHistory(true);
    }
  }

  async _loadHistory(background = false) {
    if (!this.hass || !this.config) return;
    const version = ++this._requestVersion;
    const entityIds = this.config.entities.map(({ entity }) => entity);
    const booleanEntityIds = entityIds.filter((entityId) => (
      isBooleanEntity(entityId, this.hass.states?.[entityId])
    ));
    const startTime = this._viewStart - (this._durationMs * PREFETCH_WINDOWS);
    const endTime = Math.min(Date.now(), this._viewEnd + (this._durationMs * PREFETCH_WINDOWS));
    const statisticsPeriod = this._statisticsPeriod;
    const resolutionMs = this.config.optimize_data
      ? statisticsPeriod?.milliseconds ?? this._targetResolutionMs
      : 0;
    this._loading = !background;
    if (!background) this._error = undefined;

    try {
      const result = await fetchOptimizedGraphHistory(
        this.hass,
        entityIds,
        startTime,
        endTime,
        statisticsPeriod?.period,
        booleanEntityIds,
      );
      if (version !== this._requestVersion) return;
      this._history = Object.fromEntries(entityIds.map((entityId) => [
        entityId,
        decimateMinMax(
          result.history[entityId] ?? [],
          booleanEntityIds.includes(entityId) ? 0 : resolutionMs,
        ),
      ]));
      this._statisticsRanges = Object.fromEntries(entityIds.map((entityId) => [
        entityId,
        decimateRanges(result.ranges[entityId] ?? [], resolutionMs),
      ]));
      this._statisticsEntities = new Set(result.statisticsIds);
      this._loadedStart = startTime;
      this._loadedEnd = endTime;
      this._loadedResolutionMs = resolutionMs;
      this._error = undefined;
    } catch (error) {
      if (version !== this._requestVersion) return;
      if (!background) {
        this._error = error instanceof Error ? error.message : String(error);
      }
    } finally {
      if (version === this._requestVersion) this._loading = false;
    }
  }

  _shiftWindow(fraction) {
    const requestedEnd = this._viewEnd + (this._durationMs * fraction);
    const now = Date.now();
    this._followNow = requestedEnd >= now;
    this._viewEnd = this._followNow ? now : requestedEnd;
    this._syncCursorTime();
    this._ensureHistory();
  }

  _changeDuration(factor) {
    const duration = clamp(this._durationMs * factor, MIN_WINDOW_MS, MAX_WINDOW_MS);
    if (duration === this._durationMs) return;
    const wasAtPresent = this._isAtPresent;
    const center = this._viewEnd - (this._durationMs / 2);
    this._durationMs = duration;
    this._followNow = wasAtPresent;
    this._viewEnd = wasAtPresent ? Date.now() : Math.min(Date.now(), center + (duration / 2));
    this._syncCursorTime();
    this._ensureHistory();
  }

  _resetView() {
    this._durationMs = this.config.timeWindowMs;
    this._viewEnd = Date.now();
    this._followNow = true;
    this._cursorTime = undefined;
    this._cursorRatio = undefined;
    this._ensureHistory();
  }

  _eventSvgX(event) {
    const svgElement = event.currentTarget?.ownerSVGElement
      ?? this.renderRoot.querySelector('.graph-svg');
    const bounds = svgElement?.getBoundingClientRect();
    if (!bounds?.width) return undefined;
    return ((event.clientX - bounds.left) / bounds.width) * this._layout.width;
  }

  _pointerDown(event) {
    if (event.button != null && event.button !== 0) return;
    const x = this._eventSvgX(event);
    if (!Number.isFinite(x)) return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    this._drag = {
      pointerId: event.pointerId,
      startX: x,
      currentX: x,
      baseViewEnd: this._viewEnd,
      baseFollowNow: this._followNow,
      axisDuration: this._axisDurationMs,
      hasDragged: false,
    };
  }

  _pointerMove(event) {
    if (this._drag?.pointerId !== event.pointerId) return;
    const x = this._eventSvgX(event);
    if (!Number.isFinite(x)) return;
    this._drag.currentX = x;
    const difference = x - this._drag.startX;
    if (!this._drag.hasDragged && Math.abs(difference) < 6) return;
    this._drag.hasDragged = true;
    const plotWidth = this._layout.right - this._layout.left;
    const requestedEnd = this._drag.baseViewEnd
      - ((difference / plotWidth) * this._drag.axisDuration);
    const now = Date.now();
    this._followNow = requestedEnd >= now;
    this._viewEnd = this._followNow ? now : requestedEnd;
    this._syncCursorTime();
  }

  _pointerUp(event) {
    if (this._drag?.pointerId !== event.pointerId) return;
    const drag = this._drag;
    this._drag = undefined;
    if (drag.hasDragged) {
      this._ensureHistory();
      return;
    }
    const plotWidth = this._layout.right - this._layout.left;
    const traceEndX = this._x(this._viewEnd, this._layout);
    const x = clamp(drag.currentX, this._layout.left, traceEndX);
    this._cursorRatio = (x - this._layout.left) / plotWidth;
    this._syncCursorTime();
  }

  _pointerCancel(event) {
    if (this._drag?.pointerId !== event.pointerId) return;
    if (this._drag.hasDragged) {
      this._viewEnd = this._drag.baseViewEnd;
      this._followNow = this._drag.baseFollowNow;
      this._syncCursorTime();
    }
    this._drag = undefined;
  }

  _pointsAroundRange(points, startTime, endTime) {
    const visible = [];
    let preceding;
    let following;
    for (const point of points) {
      if (point.time < startTime) {
        preceding = point;
      } else if (point.time <= endTime) {
        visible.push(point);
      } else {
        following = point;
        break;
      }
    }
    if (preceding) visible.unshift(preceding);
    if (following) visible.push(following);
    return visible;
  }

  _displaySeries(layout) {
    const renderResolutionMs = this.config.optimize_data
      ? this._durationMs / Math.max(1, layout.right - layout.left)
      : 0;
    return this.config.entities.map((entry) => {
      let points = mergeCurrentState(
        this._history[entry.entity] ?? [],
        this.hass?.states?.[entry.entity],
        this._viewStart,
        this._viewEnd,
      );
      const currentState = this._followNow && this._statisticsEntities.has(entry.entity)
        ? statePoint(this.hass?.states?.[entry.entity])
        : undefined;
      if (currentState?.value != null) {
        points = points.filter((point) => point.time < this._viewEnd);
        points.push({ time: this._viewEnd, value: currentState.value });
      }
      const lastPoint = points.at(-1);
      if (lastPoint?.value != null && lastPoint.time < this._viewEnd) {
        points = [...points, { time: this._viewEnd, value: lastPoint.value }];
      }
      const cursorPoints = this._pointsAroundRange(points, this._viewStart, this._viewEnd);
      const isBoolean = isBooleanEntity(entry.entity, this.hass?.states?.[entry.entity])
        || cursorPoints.some((point) => point.isBoolean);
      const ranges = (this._statisticsRanges[entry.entity] ?? [])
        .filter((range) => range.time >= this._viewStart && range.time <= this._viewEnd);
      return {
        ...entry,
        isBoolean,
        cursorPoints,
        points: isBoolean ? cursorPoints : decimateMinMax(cursorPoints, renderResolutionMs),
        ranges: decimateRanges(ranges, renderResolutionMs),
      };
    });
  }

  _prunedPoints(points, startTime) {
    const kept = points.filter((point) => point.time >= startTime);
    const preceding = [...points].reverse().find((point) => point.time < startTime);
    if (preceding) kept.unshift({ ...preceding, time: startTime });
    return kept;
  }

  _ingestLiveStates(oldHass) {
    const now = Date.now();
    const startTime = now - (this._durationMs * (PREFETCH_WINDOWS + 1));
    let changed = false;
    const history = { ...this._history };
    for (const { entity } of this.config.entities) {
      if (oldHass.states?.[entity] === this.hass?.states?.[entity]) continue;
      const points = mergeCurrentState(
        history[entity] ?? [],
        this.hass?.states?.[entity],
        startTime,
        now,
      );
      const prunedPoints = this._prunedPoints(points, startTime);
      history[entity] = isBooleanEntity(entity, this.hass?.states?.[entity])
        || prunedPoints.some((point) => point.isBoolean)
        ? prunedPoints
        : decimateMinMax(prunedPoints, this._loadedResolutionMs ?? this._targetResolutionMs);
      changed = true;
    }
    this._viewEnd = now;
    this._syncCursorTime();
    if (Number.isFinite(this._loadedStart)) this._loadedStart = Math.max(this._loadedStart, startTime);
    if (Number.isFinite(this._loadedEnd)) this._loadedEnd = now;
    if (changed) this._history = history;
  }

  _advanceLiveWindow() {
    if (!this._followNow || !this.config || this._drag) return;
    const now = Date.now();
    const startTime = now - (this._durationMs * (PREFETCH_WINDOWS + 1));
    this._viewEnd = now;
    this._syncCursorTime();
    if (Number.isFinite(this._loadedStart)) this._loadedStart = Math.max(this._loadedStart, startTime);
    if (Number.isFinite(this._loadedEnd)) this._loadedEnd = now;
    this._history = Object.fromEntries(
      Object.entries(this._history).map(([entity, points]) => [
        entity,
        decimateMinMax(
          this._prunedPoints(points, startTime),
          this._loadedResolutionMs ?? this._targetResolutionMs,
        ),
      ])
    );
  }

  _x(time, layout) {
    return layout.left + ((time - this._viewStart) / this._axisDurationMs) * (layout.right - layout.left);
  }

  _syncCursorTime() {
    this._cursorTime = Number.isFinite(this._cursorRatio)
      ? this._viewStart + (this._cursorRatio * this._axisDurationMs)
      : undefined;
  }

  _toggleCursor() {
    if (Number.isFinite(this._cursorRatio)) {
      this._cursorRatio = undefined;
      this._cursorTime = undefined;
      return;
    }
    this._cursorRatio = 0.5;
    this._syncCursorTime();
  }

  _y(value, axis, layout) {
    return layout.bottom - ((value - axis.min) / (axis.max - axis.min)) * (layout.bottom - layout.top);
  }

  _axisFor(entry) {
    if (entry.axis === 'right') return this.config.right_axis;
    if (entry.axis === 'hidden') return this.config.hidden_axis;
    return this.config.left_axis;
  }

  _formatNumber(value, axis) {
    const range = Math.abs(axis.max - axis.min);
    const maximumFractionDigits = range < 1 ? 3 : range < 10 ? 2 : range < 100 ? 1 : 0;
    return new Intl.NumberFormat(this.hass?.locale?.language, { maximumFractionDigits }).format(value);
  }

  _formatValue(value, axis) {
    const number = this._formatNumber(value, axis);
    return axis.unit ? `${number} ${axis.unit}` : number;
  }

  _formatTime(time, includeDate = false, includeTime = true) {
    const date = new Date(time);
    const parts = [];
    if (includeDate) {
      const dateParts = new Intl.DateTimeFormat(this.hass?.locale?.language, {
        day: '2-digit',
        month: 'short',
      }).formatToParts(date);
      const day = dateParts.find((part) => part.type === 'day')?.value ?? '';
      const rawMonth = dateParts.find((part) => part.type === 'month')?.value ?? '';
      const month = rawMonth ? `${rawMonth[0].toUpperCase()}${rawMonth.slice(1)}` : '';
      parts.push(`${day} ${month}`.trim());
    }
    if (includeTime) {
      parts.push(new Intl.DateTimeFormat(this.hass?.locale?.language, {
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
      }).format(date));
    }
    return parts.join(' ');
  }

  _path(points, axis, layout, step = false) {
    let drawing = false;
    return points.map((point) => {
      if (point.value == null) {
        if (step) drawing = false;
        return '';
      }
      const x = this._x(point.time, layout).toFixed(2);
      const y = this._y(point.value, axis, layout).toFixed(2);
      const command = drawing ? (step ? `H${x} V${y}` : `L${x},${y}`) : `M${x},${y}`;
      drawing = true;
      return command;
    }).join(' ');
  }

  _areaPath(points, axis, layout, step = false) {
    const numericPoints = points.filter((point) => point.value != null);
    if (numericPoints.length < 2) return '';
    const first = numericPoints[0];
    const last = numericPoints.at(-1);
    const line = numericPoints.map((point, index) => {
      const x = this._x(point.time, layout).toFixed(2);
      const y = this._y(point.value, axis, layout).toFixed(2);
      if (index === 0) return `M${x},${y}`;
      return step ? `H${x} V${y}` : `L${x},${y}`;
    }).join(' ');
    return `${line} L${this._x(last.time, layout).toFixed(2)},${layout.bottom} L${this._x(first.time, layout).toFixed(2)},${layout.bottom} Z`;
  }

  _statisticsRangePath(ranges, axis, layout) {
    if (ranges.length < 2) return '';
    const upper = ranges.map((range, index) => {
      const command = index === 0 ? 'M' : 'L';
      return `${command}${this._x(range.time, layout).toFixed(2)},${this._y(range.max, axis, layout).toFixed(2)}`;
    }).join(' ');
    const lower = [...ranges].reverse().map((range) => (
      `L${this._x(range.time, layout).toFixed(2)},${this._y(range.min, axis, layout).toFixed(2)}`
    )).join(' ');
    return `${upper} ${lower} Z`;
  }

  _pointAtTime(points, time, step = false) {
    let previous;
    for (const point of points) {
      if (point.value == null) continue;
      if (point.time === time) return point;
      if (point.time > time) {
        if (!previous) return undefined;
        if (step) return { time, value: previous.value };
        const fraction = (time - previous.time) / (point.time - previous.time);
        return {
          time,
          value: previous.value + fraction * (point.value - previous.value),
        };
      }
      previous = point;
    }
    return previous?.time === time ? previous : undefined;
  }

  _renderAxes(layout) {
    const verticalTicks = Array.from({ length: Y_TICK_COUNT }, (_, index) => index / (Y_TICK_COUNT - 1));
    const plotWidth = layout.right - layout.left;
    const timeTickCount = clamp(Math.floor(plotWidth / 140) + 1, 3, 5);
    const timeTicks = Array.from({ length: timeTickCount }, (_, index) => index / (timeTickCount - 1));
    return svg`
      ${verticalTicks.map((fraction) => {
        const y = layout.bottom - fraction * (layout.bottom - layout.top);
        const leftValue = this.config.left_axis.min
          + fraction * (this.config.left_axis.max - this.config.left_axis.min);
        const rightValue = this.config.right_axis
          ? this.config.right_axis.min + fraction * (this.config.right_axis.max - this.config.right_axis.min)
          : undefined;
        return svg`
          <line class="grid-line" x1=${layout.left} y1=${y} x2=${layout.right} y2=${y}></line>
          <text class="axis-label left-axis-label" x=${layout.left - AXIS_TICK_GAP} y=${y + 6} text-anchor="end">${this._formatValue(leftValue, this.config.left_axis)}</text>
          ${this.config.right_axis ? svg`
            <text class="axis-label right-axis-label" x=${layout.right + AXIS_TICK_GAP} y=${y + 6}>${this._formatValue(rightValue, this.config.right_axis)}</text>
          ` : nothing}
        `;
      })}
      ${timeTicks.map((fraction, index) => {
        const x = layout.left + fraction * (layout.right - layout.left);
        const time = this._viewStart + fraction * this._axisDurationMs;
        const datesOnly = this._durationMs > 7 * 24 * 60 * 60 * 1000;
        const includeDate = datesOnly
          || this._durationMs > 24 * 60 * 60 * 1000
          || index === 0;
        return svg`
          <line class="grid-line" x1=${x} y1=${layout.top} x2=${x} y2=${layout.bottom}></line>
          <text class="time-label" x=${x} y=${layout.bottom + 28} text-anchor=${fraction === 0 ? 'start' : fraction === 1 ? 'end' : 'middle'}>${this._formatTime(time, includeDate, !datesOnly)}</text>
        `;
      })}
      <text class="axis-title left-axis-title" x=${layout.leftTitleX} y=${(layout.top + layout.bottom) / 2} text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 ${layout.leftTitleX} ${(layout.top + layout.bottom) / 2})">${this.config.left_axis.name}</text>
      ${this.config.right_axis ? svg`
        <text class="axis-title right-axis-title" x=${layout.rightTitleX} y=${(layout.top + layout.bottom) / 2} text-anchor="middle" dominant-baseline="middle" transform="rotate(90 ${layout.rightTitleX} ${(layout.top + layout.bottom) / 2})">${this.config.right_axis.name}</text>
      ` : nothing}
    `;
  }

  _renderLatestLabels(series, layout) {
    const entries = series.map((entry) => {
      const point = [...entry.points].reverse().find((candidate) =>
        candidate.time <= this._viewEnd && candidate.value != null
      );
      if (!point) return undefined;
      const axis = this._axisFor(entry);
      const y = this._y(point.value, axis, layout);
      if (y < layout.top || y > layout.bottom) return undefined;
      return { entry, point, x: this._x(point.time, layout), y };
    }).filter(Boolean);

    return distributeLabels(entries, layout.top + 7, layout.bottom - 3).map(({ entry, point, x, y, labelY }) => {
      const axis = this._axisFor(entry);
      const labelX = x + 8;
      return svg`
        ${Math.abs(labelY - y) > 2 ? svg`<line x1=${x} y1=${y} x2=${labelX} y2=${labelY} stroke=${entry.color} opacity=".55"></line>` : nothing}
        <circle cx=${x} cy=${y} r=${Math.max(2.5, entry.line_width + 1)} fill=${entry.color}></circle>
        <text class="value-label" x=${labelX} y=${labelY + 6} text-anchor="start" fill=${entry.color}>${this._formatValue(point.value, axis)}</text>
      `;
    });
  }

  _renderCursor(series, layout) {
    if (!Number.isFinite(this._cursorTime)) return nothing;
    const x = this._x(this._cursorTime, layout);
    const entries = series.map((entry) => {
      const point = this._pointAtTime(entry.cursorPoints, this._cursorTime, entry.isBoolean);
      if (!point) return undefined;
      const axis = this._axisFor(entry);
      const y = this._y(point.value, axis, layout);
      if (y < layout.top || y > layout.bottom) return undefined;
      return { entry, point, y };
    }).filter(Boolean);
    const placeLeft = x > (layout.left + layout.right) / 2;
    const labelX = placeLeft ? x - 8 : x + 8;
    const edgeInset = Math.ceil(this._cursorValueGap / 2);
    return svg`
      <line class="cursor-line" x1=${x} y1=${layout.top} x2=${x} y2=${layout.bottom}></line>
      ${distributeLabels(
        entries,
        layout.top + edgeInset,
        layout.bottom - edgeInset,
        this._cursorValueGap,
      ).map(({ entry, point, y, labelY }) => {
        const axis = this._axisFor(entry);
        return svg`
          ${Math.abs(labelY - y) > 2 ? svg`<line x1=${x} y1=${y} x2=${labelX} y2=${labelY} stroke=${entry.color} opacity=".55"></line>` : nothing}
          <circle cx=${x} cy=${y} r="3.5" fill=${entry.color}></circle>
          <text class="value-label cursor-value-label" x=${labelX} y=${labelY + 6} text-anchor=${placeLeft ? 'end' : 'start'} fill=${entry.color}>${entry.name}: ${this._formatValue(point.value, axis)}</text>
        `;
      })}
      <text class="value-label cursor-time-label" x=${x} y=${layout.bottom + 28} text-anchor="middle" fill="var(--mo-graph-cursor-color, var(--primary-text-color))">${this._formatTime(this._cursorTime, true)}</text>
    `;
  }

  _renderGraph() {
    const layout = this._layout;
    const series = this._displaySeries(layout);
    const hasData = series.some((entry) =>
      this._pointAtTime(entry.cursorPoints, this._viewStart, entry.isBoolean)
      || entry.cursorPoints.some((point) =>
        point.time >= this._viewStart && point.time <= this._viewEnd && point.value != null
      )
    );
    const traceEndX = this._x(this._viewEnd, layout);
    return html`
      <svg class="graph-svg" viewBox="0 0 ${layout.width} ${layout.height}" preserveAspectRatio="none" role="img" aria-label="Entity history graph">
        <defs>
          <clipPath id=${this._clipId}>
            <rect x=${layout.left} y=${layout.top} width=${traceEndX - layout.left} height=${layout.bottom - layout.top}></rect>
          </clipPath>
        </defs>
        ${this._renderAxes(layout)}
        <g clip-path="url(#${this._clipId})">
          ${series.filter((entry) => entry.ranges.length > 1).map((entry) => svg`
            <path
              class="statistics-range"
              d=${this._statisticsRangePath(entry.ranges, this._axisFor(entry), layout)}
              fill=${entry.color}
            ></path>
          `)}
          ${series.filter((entry) => entry.fill).map((entry) => svg`
            <path
              class="series-area"
              d=${this._areaPath(entry.points, this._axisFor(entry), layout, entry.isBoolean)}
              fill=${entry.color}
            ></path>
          `)}
          ${series.map((entry) => {
            const axis = this._axisFor(entry);
            return svg`
              <path
                class="series-line"
                d=${this._path(entry.points, axis, layout, entry.isBoolean)}
                stroke=${entry.color}
                stroke-width=${entry.line_width}
                stroke-dasharray=${entry.line_style === 'dashed' ? '8 6' : nothing}
              ></path>
            `;
          })}
        </g>
        ${hasData && !Number.isFinite(this._cursorTime) ? this._renderLatestLabels(series, layout) : nothing}
        ${this._renderCursor(series, layout)}
        ${!hasData && !this._loading && !this._error ? svg`
          <text class="empty-label" x=${(layout.left + layout.right) / 2} y=${(layout.top + layout.bottom) / 2} text-anchor="middle">No numeric history in this period</text>
        ` : nothing}
        <rect
          class="plot-hit-area"
          x=${layout.left}
          y=${layout.top}
          width=${layout.right - layout.left}
          height=${layout.bottom - layout.top}
          @pointerdown=${this._pointerDown}
          @pointermove=${this._pointerMove}
          @pointerup=${this._pointerUp}
          @pointercancel=${this._pointerCancel}
        ></rect>
      </svg>
    `;
  }

  render() {
    if (!this.config || !this.hass) return nothing;
    return html`
      <ha-card>
        <div class="topbar">
          <div class="legend" aria-label="Graph legend">
            ${this.config.entities.map((entry) => html`
              <span class="legend-item">
                <svg class="legend-line" viewBox="0 0 32 10" aria-hidden="true">
                  ${entry.fill ? svg`<rect class="legend-fill" x="1" y="5" width="30" height="5" fill=${entry.color}></rect>` : nothing}
                  <line x1="1" y1="5" x2="31" y2="5" stroke=${entry.color} stroke-width=${entry.line_width} stroke-dasharray=${entry.line_style === 'dashed' ? '8 6' : nothing}></line>
                </svg>
                <span>${entry.name}</span>
              </span>
            `)}
          </div>
          <div class="toolbar" aria-label="Graph navigation">
            <button class="control" type="button" title="Previous period" aria-label="Previous period" @click=${() => this._shiftWindow(-0.5)}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
            <button class="control" type="button" title="Next period" aria-label="Next period" ?disabled=${this._isAtPresent} @click=${() => this._shiftWindow(0.5)}><ha-icon icon="mdi:chevron-right"></ha-icon></button>
            <button class="control" type="button" title="Shorter period" aria-label="Shorter period" ?disabled=${this._durationMs <= MIN_WINDOW_MS} @click=${() => this._changeDuration(0.5)}><ha-icon icon="mdi:magnify-plus-outline"></ha-icon></button>
            <span class="window-label">${formatWindow(this._durationMs)}</span>
            <button class="control" type="button" title="Longer period" aria-label="Longer period" ?disabled=${this._durationMs >= MAX_WINDOW_MS} @click=${() => this._changeDuration(2)}><ha-icon icon="mdi:magnify-minus-outline"></ha-icon></button>
            <button
              class="control ${Number.isFinite(this._cursorTime) ? 'active' : ''}"
              type="button"
              title=${Number.isFinite(this._cursorTime) ? 'Hide inspection cursor' : 'Show inspection cursor'}
              aria-label=${Number.isFinite(this._cursorTime) ? 'Hide inspection cursor' : 'Show inspection cursor'}
              aria-pressed=${String(Number.isFinite(this._cursorTime))}
              @click=${this._toggleCursor}
            ><ha-icon icon="mdi:cursor-default-click-outline"></ha-icon></button>
            <button class="control" type="button" title="Reset view" aria-label="Reset view" @click=${this._resetView}><ha-icon icon="mdi:restore"></ha-icon></button>
          </div>
        </div>
        <div class="graph-stage">
          ${this._renderGraph()}
          ${this._loading ? html`<div class="status">Loading history…</div>` : nothing}
          ${this._error ? html`<div class="status error" role="alert">${this._error}<button class="control retry" type="button" title="Retry" aria-label="Retry" @click=${() => this._ensureHistory(true)}><ha-icon icon="mdi:refresh"></ha-icon></button></div>` : nothing}
        </div>
      </ha-card>
    `;
  }

  getCardSize() {
    return 4;
  }

  getGridOptions() {
    return { columns: 12, rows: 4, min_columns: 4, min_rows: 2 };
  }

  static getStubConfig(hass) {
    const numericEntities = Object.entries(hass?.states ?? {})
      .filter(([, state]) => Number.isFinite(Number(state.state)))
      .slice(0, 2);
    return {
      time_window: '24h',
      left_axis: { name: 'Value', min: 0, max: 100 },
      entities: numericEntities.length
        ? numericEntities.map(([entity], index) => ({ entity, axis: 'left', color: ['#FFC107', '#03A9F4'][index] }))
        : [{ entity: 'sensor.example', name: 'Example', axis: 'left', color: '#FFC107' }],
    };
  }
}

if (!customElements.get('mo-graph')) customElements.define('mo-graph', MoGraph);
