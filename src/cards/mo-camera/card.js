import { LitElement, html, nothing } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';

import { cameraStyle } from './style.js';

const WATCHDOG_CHECK_INTERVAL = 10_000;
const WATCHDOG_STALL_TIMEOUT = 30_000;
const WATCHDOG_HEALTHY_RESET = 5 * 60_000;
const WATCHDOG_RESTART_DELAYS = [500, 5_000, 15_000, 60_000];
const MEDIA_TIME_EPSILON = 0.05;

export class MoCamera extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    _fullscreen: { state: true },
    _aspectRatio: { state: true },
    _fittedSize: { state: true },
    _streamEnabled: { state: true },
  };

  static styles = cameraStyle;

  constructor() {
    super();
    this._fullscreen = false;
    this._fittedSize = undefined;
    this._streamEnabled = true;
    this._handleFullscreenChange = this._handleFullscreenChange.bind(this);
    this._handleDocumentVisibilityChange = this._handleDocumentVisibilityChange.bind(this);
    this._resizeObserver = new ResizeObserver(() => this._updateFittedSize());
    this._watchdogTimer = undefined;
    this._watchdogRestartTimer = undefined;
    this._watchdogVideo = undefined;
    this._watchdogFrameRequest = undefined;
    this._watchdogLastMediaTime = undefined;
    this._watchdogLastFrameAt = 0;
    this._watchdogObservedFrameAt = 0;
    this._watchdogLastProgressAt = performance.now();
    this._watchdogHealthySince = undefined;
    this._watchdogRestartAttempts = 0;
    this._watchdogRestartPending = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this._streamEnabled = true;
    this._watchdogRestartAttempts = 0;
    document.addEventListener('fullscreenchange', this._handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', this._handleFullscreenChange);
    document.addEventListener('visibilitychange', this._handleDocumentVisibilityChange);
    this._resizeObserver.observe(this);
    this._startWatchdog();
  }

  disconnectedCallback() {
    document.removeEventListener('fullscreenchange', this._handleFullscreenChange);
    document.removeEventListener('webkitfullscreenchange', this._handleFullscreenChange);
    document.removeEventListener('visibilitychange', this._handleDocumentVisibilityChange);
    this._resizeObserver.disconnect();
    this._stopWatchdog();
    super.disconnectedCallback();
  }

  setConfig(config) {
    if (!config?.entity) throw new Error('mo-camera requires a camera entity.');
    if (!config.entity.startsWith('camera.')) {
      throw new Error('mo-camera entity must belong to the camera domain.');
    }
    if (config.watchdog != null && typeof config.watchdog !== 'boolean') {
      throw new Error('mo-camera watchdog must be true or false.');
    }
    this._aspectRatio = this._normalizeAspectRatio(config.aspect_ratio);
    this.config = { ...config, watchdog: config.watchdog ?? true };
    this._cancelPendingWatchdogRestart();
    this._watchdogRestartAttempts = 0;
    this._streamEnabled = true;
    this._resetWatchdogProgress();
    this.updateComplete.then(() => this._updateFittedSize());
  }

  _startWatchdog() {
    if (this._watchdogTimer) return;
    this._resetWatchdogProgress();
    this._watchdogTimer = window.setInterval(
      () => this._checkStreamHealth(),
      WATCHDOG_CHECK_INTERVAL,
    );
  }

  _stopWatchdog() {
    if (this._watchdogTimer) window.clearInterval(this._watchdogTimer);
    this._watchdogTimer = undefined;
    this._cancelPendingWatchdogRestart();
    this._setWatchdogVideo(undefined);
  }

  _handleDocumentVisibilityChange() {
    if (!document.hidden) this._resetWatchdogProgress();
  }

  _resetWatchdogProgress() {
    this._watchdogLastMediaTime = undefined;
    this._watchdogLastFrameAt = 0;
    this._watchdogObservedFrameAt = 0;
    this._watchdogLastProgressAt = performance.now();
    this._watchdogHealthySince = undefined;
  }

  _cancelPendingWatchdogRestart() {
    if (this._watchdogRestartTimer) window.clearTimeout(this._watchdogRestartTimer);
    this._watchdogRestartTimer = undefined;
    this._watchdogRestartPending = false;
  }

  _findVideoElement(node) {
    if (!node) return undefined;
    if (node instanceof HTMLVideoElement) return node;

    const roots = [];
    if (node.shadowRoot) roots.push(node.shadowRoot);
    if (node instanceof ShadowRoot || node instanceof DocumentFragment) roots.push(node);

    for (const root of roots) {
      for (const child of root.querySelectorAll('*')) {
        if (child instanceof HTMLVideoElement) return child;
        if (child.shadowRoot) {
          const video = this._findVideoElement(child);
          if (video) return video;
        }
      }
    }
    return undefined;
  }

  _setWatchdogVideo(video) {
    if (video === this._watchdogVideo) return;
    const oldVideo = this._watchdogVideo;
    if (oldVideo && this._watchdogFrameRequest != null && oldVideo.cancelVideoFrameCallback) {
      oldVideo.cancelVideoFrameCallback(this._watchdogFrameRequest);
    }

    this._watchdogVideo = video;
    this._watchdogFrameRequest = undefined;
    this._resetWatchdogProgress();
    if (!video?.requestVideoFrameCallback) return;

    const observeFrame = () => {
      if (this._watchdogVideo !== video) return;
      this._watchdogLastFrameAt = performance.now();
      this._watchdogFrameRequest = video.requestVideoFrameCallback(observeFrame);
    };
    this._watchdogFrameRequest = video.requestVideoFrameCallback(observeFrame);
  }

  _recordWatchdogProgress(now) {
    this._watchdogLastProgressAt = now;
    this._watchdogHealthySince ??= now;
    if (now - this._watchdogHealthySince >= WATCHDOG_HEALTHY_RESET) {
      this._watchdogRestartAttempts = 0;
    }
  }

  _checkStreamHealth() {
    if (
      !this.isConnected
      || this.config?.watchdog === false
      || !this._streamEnabled
      || this._watchdogRestartPending
      || document.hidden
    ) return;

    const stateObj = this.hass?.states?.[this.config?.entity];
    if (!stateObj || stateObj.state === 'unavailable' || stateObj.state === 'unknown') {
      this._resetWatchdogProgress();
      return;
    }

    const stream = this.renderRoot.querySelector('ha-camera-stream');
    const video = this._findVideoElement(stream);
    this._setWatchdogVideo(video);

    const now = performance.now();
    let progressed = false;
    if (video) {
      const mediaTime = video.currentTime;
      if (
        Number.isFinite(mediaTime)
        && this._watchdogLastMediaTime != null
        && Math.abs(mediaTime - this._watchdogLastMediaTime) >= MEDIA_TIME_EPSILON
      ) progressed = true;
      if (Number.isFinite(mediaTime)) this._watchdogLastMediaTime = mediaTime;

      if (this._watchdogLastFrameAt > this._watchdogObservedFrameAt) progressed = true;
      this._watchdogObservedFrameAt = this._watchdogLastFrameAt;
    }

    if (progressed) {
      this._recordWatchdogProgress(now);
      return;
    }

    this._watchdogHealthySince = undefined;
    if (now - this._watchdogLastProgressAt < WATCHDOG_STALL_TIMEOUT) return;
    this._restartStalledStream();
  }

  async _restartStalledStream() {
    if (this._watchdogRestartPending) return;
    this._watchdogRestartPending = true;
    const attempt = this._watchdogRestartAttempts;
    const delay = WATCHDOG_RESTART_DELAYS[Math.min(attempt, WATCHDOG_RESTART_DELAYS.length - 1)];
    this._watchdogRestartAttempts += 1;
    console.warn(
      `[mo-camera] No video progress detected for ${this.config.entity}; restarting the stream.`,
    );

    this._setWatchdogVideo(undefined);
    this._streamEnabled = false;
    await this.updateComplete;
    if (!this.isConnected || this.config?.watchdog === false) {
      this._watchdogRestartPending = false;
      return;
    }

    this._watchdogRestartTimer = window.setTimeout(() => {
      this._watchdogRestartTimer = undefined;
      this._watchdogRestartPending = false;
      this._resetWatchdogProgress();
      this._streamEnabled = true;
    }, delay);
  }

  _normalizeAspectRatio(value) {
    if (value == null || value === '') return undefined;
    if (typeof value === 'number') {
      if (Number.isFinite(value) && value > 0) return value;
      throw new Error('mo-camera aspect_ratio must be a positive number or ratio.');
    }

    const text = String(value).trim();
    const ratioMatch = text.match(/^([0-9]*\.?[0-9]+)\s*(?:\/|:)\s*([0-9]*\.?[0-9]+)$/);
    const ratio = ratioMatch
      ? Number(ratioMatch[1]) / Number(ratioMatch[2])
      : Number(text);
    if (!Number.isFinite(ratio) || ratio <= 0) {
      throw new Error('mo-camera aspect_ratio must be a positive number or ratio.');
    }
    return ratio;
  }

  _updateFittedSize() {
    const ratio = this._aspectRatio;
    if (!ratio) {
      if (this._fittedSize) this._fittedSize = undefined;
      return;
    }

    const availableWidth = this.clientWidth;
    const availableHeight = this.clientHeight;
    if (availableWidth <= 0 || availableHeight <= 0) return;

    const widthLimited = availableWidth / availableHeight <= ratio;
    const width = widthLimited ? availableWidth : availableHeight * ratio;
    const height = widthLimited ? availableWidth / ratio : availableHeight;
    if (this._fittedSize?.width === width && this._fittedSize?.height === height) return;
    this._fittedSize = { width, height };
  }

  _handleFullscreenChange() {
    this._fullscreen = Boolean(document.fullscreenElement ?? document.webkitFullscreenElement);
  }

  async _toggleFullscreen() {
    const card = this.renderRoot.querySelector('ha-card');
    if (!card) return;

    const fullscreenElement = document.fullscreenElement ?? document.webkitFullscreenElement;
    if (fullscreenElement) {
      const exitFullscreen = document.exitFullscreen ?? document.webkitExitFullscreen;
      if (exitFullscreen) await exitFullscreen.call(document);
      this._fullscreen = false;
      return;
    }

    const requestFullscreen = card.requestFullscreen ?? card.webkitRequestFullscreen;
    if (requestFullscreen) await requestFullscreen.call(card);
    this._fullscreen = Boolean(document.fullscreenElement ?? document.webkitFullscreenElement);
  }

  shouldUpdate(changedProperties) {
    if (changedProperties.has('config') || changedProperties.has('_fullscreen')) return true;
    if (!changedProperties.has('hass')) return true;

    const oldHass = changedProperties.get('hass');
    const entity = this.config?.entity;
    return !oldHass || !entity || oldHass.states[entity] !== this.hass?.states?.[entity];
  }

  render() {
    if (!this.config || !this.hass) return nothing;
    const stateObj = this.hass.states[this.config.entity];

    return html`
      <ha-card style=${styleMap(this._fullscreen || !this._fittedSize ? {} : {
        width: `${this._fittedSize.width}px`,
        height: `${this._fittedSize.height}px`,
      })}>
        ${stateObj && this._streamEnabled ? html`
          <ha-camera-stream
            .hass=${this.hass}
            .stateObj=${stateObj}
            .controls=${false}
            .muted=${true}
            .fitMode=${'contain'}
          ></ha-camera-stream>
        ` : nothing}
        <button
          class="fullscreen-button"
          type="button"
          aria-label=${this._fullscreen ? 'Close fullscreen' : 'Open fullscreen'}
          title=${this._fullscreen ? 'Close fullscreen' : 'Open fullscreen'}
          @click=${this._toggleFullscreen}
        >
          <ha-icon
            class="fullscreen-icon"
            .icon=${this._fullscreen ? 'mdi:fullscreen-exit' : 'mdi:fullscreen'}
          ></ha-icon>
        </button>
      </ha-card>
    `;
  }

  getCardSize() { return 4; }

  getGridOptions() {
    return { columns: 6, rows: 4, min_columns: 2, min_rows: 2 };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'entity', required: true, selector: { entity: { domain: 'camera' } } },
        { name: 'aspect_ratio', selector: { text: {} } },
        { name: 'watchdog', selector: { boolean: {} } },
      ],
      computeLabel: (schema) => ({
        entity: 'Camera entity',
        aspect_ratio: 'Aspect ratio',
        watchdog: 'Automatic stream recovery',
      })[schema.name],
    };
  }

  static getStubConfig(hass) {
    const entity = Object.keys(hass?.states ?? {}).find((entityId) => entityId.startsWith('camera.'));
    return entity ? { entity } : {};
  }
}

if (!customElements.get('mo-camera')) customElements.define('mo-camera', MoCamera);
