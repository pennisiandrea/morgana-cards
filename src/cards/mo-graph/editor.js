import { LitElement, css, html, nothing } from 'lit';

import { GRAPH_COLORS } from './config.js';

function cloneConfig(config) {
  const cloned = {
    ...config,
    left_axis: { ...(config?.left_axis ?? {}) },
    entities: (config?.entities ?? []).map((entry) => ({ ...entry })),
  };
  if (config?.right_axis) cloned.right_axis = { ...config.right_axis };
  if (config?.hidden_axis) cloned.hidden_axis = { ...config.hidden_axis };
  delete cloned.timeWindowMs;
  return cloned;
}

function colorInputValue(value) {
  return /^#[0-9a-f]{6}$/i.test(value ?? '') ? value : '#FFC107';
}

function isBooleanState(state) {
  return ['on', 'off', 'true', 'false'].includes(String(state).trim().toLowerCase());
}

export class MoGraphEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  static styles = css`
    :host { display: block; color: var(--primary-text-color); }
    .section { margin-top: 22px; }
    .header, .actions, .color-field { display: flex; align-items: center; gap: 7px; }
    .header { flex-wrap: wrap; margin-bottom: 10px; }
    h3 { flex: 1; min-width: 120px; margin: 0; font: var(--ha-font-body-medium); font-weight: 600; }
    .axis-fields, .entity-fields { display: grid; gap: 10px; }
    .axis-fields { grid-template-columns: minmax(140px, 1fr) 100px 110px 110px; }
    .hidden-axis-fields { display: grid; grid-template-columns: 110px 110px; gap: 10px; }
    .entity-fields { grid-template-columns: minmax(180px, 2fr) minmax(130px, 1fr) 90px; }
    .entity-entry { margin-top: 12px; padding: 12px; border: 1px solid var(--divider-color); border-radius: 8px; }
    .entity-entry .header { margin-bottom: 12px; }
    .title { flex: 1; min-width: 100px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
    label { display: grid; gap: 5px; min-width: 0; color: var(--secondary-text-color); font-size: 12px; }
    input, select {
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
      height: 38px;
      padding: 7px 9px;
      color: var(--primary-text-color);
      background: var(--card-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 4px;
      font: inherit;
    }
    input[type='color'] { flex: 0 0 42px; width: 42px; padding: 3px; }
    input[type='checkbox'] { width: auto; height: auto; margin: 0; }
    label.checkbox { display: flex; align-items: center; align-self: end; height: 38px; gap: 8px; }
    button { padding: 7px 10px; cursor: pointer; color: var(--primary-color); background: transparent; border: 1px solid var(--divider-color); border-radius: 4px; }
    button.danger { color: var(--error-color); }
    button:disabled { opacity: .4; cursor: default; }
    .hint, .empty { color: var(--secondary-text-color); font-size: 12px; }
    .hint { margin-top: 5px; }
    .line-fields { display: grid; grid-template-columns: minmax(140px, 1fr) 110px 110px 100px; gap: 10px; margin-top: 10px; }
    @media (max-width: 700px) {
      .axis-fields, .hidden-axis-fields, .entity-fields, .line-fields { grid-template-columns: 1fr; }
    }
  `;

  constructor() {
    super();
    this._config = {
      time_window: '24h',
      optimize_data: false,
      left_axis: { name: 'Value', min: 0, max: 100 },
      entities: [],
    };
  }

  setConfig(config) {
    this._config = cloneConfig(config);
  }

  _emit(config) {
    this._config = cloneConfig(config);
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: this._config },
      bubbles: true,
      composed: true,
    }));
  }

  _updateTop(property, rawValue) {
    const value = rawValue.trim();
    const config = { ...this._config };
    if (value) config[property] = value;
    else delete config[property];
    this._emit(config);
  }

  _updateBoolean(property, value) {
    this._emit({ ...this._config, [property]: value });
  }

  _updateAxis(side, property, rawValue) {
    const key = `${side}_axis`;
    const axis = { ...(this._config[key] ?? {}) };
    if (property === 'min' || property === 'max') {
      if (rawValue === '') delete axis[property];
      else axis[property] = Number(rawValue);
    } else {
      const value = rawValue.trim();
      if (value) axis[property] = value;
      else delete axis[property];
    }
    this._emit({ ...this._config, [key]: axis });
  }

  _enableRightAxis() {
    this._emit({
      ...this._config,
      right_axis: { name: 'Secondary value', min: 0, max: 100 },
    });
  }

  _removeRightAxis() {
    const config = cloneConfig(this._config);
    delete config.right_axis;
    config.entities = config.entities.map((entry) => entry.axis === 'right'
      ? { ...entry, axis: 'left' }
      : entry);
    this._emit(config);
  }

  _updateEntity(index, property, rawValue) {
    const entities = [...this._config.entities];
    const entry = { ...entities[index] };
    if (property === 'fill') {
      if (rawValue) entry.fill = true;
      else delete entry.fill;
    } else if (property === 'line_width') {
      if (rawValue === '') delete entry[property];
      else entry[property] = Number(rawValue);
    } else {
      const value = rawValue.trim();
      if (value) entry[property] = value;
      else delete entry[property];
    }
    entities[index] = entry;
    this._emit({ ...this._config, entities });
  }

  _moveEntity(index, offset) {
    const destination = index + offset;
    if (destination < 0 || destination >= this._config.entities.length) return;
    const entities = [...this._config.entities];
    [entities[index], entities[destination]] = [entities[destination], entities[index]];
    this._emit({ ...this._config, entities });
  }

  _removeEntity(index) {
    this._emit({
      ...this._config,
      entities: this._config.entities.filter((_, entityIndex) => entityIndex !== index),
    });
  }

  _addEntity() {
    const used = new Set(this._config.entities.map(({ entity }) => entity));
    const candidate = Object.entries(this.hass?.states ?? {})
      .find(([entityId, state]) =>
        !used.has(entityId)
        && (Number.isFinite(Number(state.state)) || isBooleanState(state.state))
      );
    const entity = candidate?.[0] ?? 'sensor.example';
    const booleanEntity = isBooleanState(candidate?.[1]?.state);
    const index = this._config.entities.length;
    this._emit({
      ...this._config,
      entities: [
        ...this._config.entities,
        {
          entity,
          name: entity.split('.')[1]?.replace(/_/g, ' ') ?? entity,
          axis: booleanEntity ? 'hidden' : 'left',
          color: GRAPH_COLORS[index % GRAPH_COLORS.length],
          line_width: 2,
          line_style: 'solid',
        },
      ],
    });
  }

  _renderAxis(side, axis) {
    return html`
      <div class="axis-fields">
        <label>Axis name<input .value=${axis?.name ?? ''} @change=${(event) => this._updateAxis(side, 'name', event.target.value)}></label>
        <label>Unit<input .value=${axis?.unit ?? ''} placeholder="°C" @change=${(event) => this._updateAxis(side, 'unit', event.target.value)}></label>
        <label>Minimum<input type="number" step="any" .value=${axis?.min == null ? '' : String(axis.min)} @change=${(event) => this._updateAxis(side, 'min', event.target.value)}></label>
        <label>Maximum<input type="number" step="any" .value=${axis?.max == null ? '' : String(axis.max)} @change=${(event) => this._updateAxis(side, 'max', event.target.value)}></label>
      </div>
    `;
  }

  _renderEntity(entry, index) {
    return html`
      <div class="entity-entry">
        <div class="header">
          <span class="title">${index + 1}. ${entry.name || entry.entity || 'Entity'}</span>
          <div class="actions">
            <button ?disabled=${index === 0} @click=${() => this._moveEntity(index, -1)}>Up</button>
            <button ?disabled=${index === this._config.entities.length - 1} @click=${() => this._moveEntity(index, 1)}>Down</button>
            <button class="danger" @click=${() => this._removeEntity(index)}>Delete</button>
          </div>
        </div>
        <div class="entity-fields">
          <label>Entity ID<input .value=${entry.entity ?? ''} placeholder="sensor.temperature" @change=${(event) => this._updateEntity(index, 'entity', event.target.value)}></label>
          <label>Legend name<input .value=${entry.name ?? ''} @change=${(event) => this._updateEntity(index, 'name', event.target.value)}></label>
          <label>Axis
            <select .value=${entry.axis ?? 'left'} @change=${(event) => this._updateEntity(index, 'axis', event.target.value)}>
              <option value="left">Left</option>
              ${this._config.right_axis ? html`<option value="right">Right</option>` : nothing}
              <option value="hidden">Hidden</option>
            </select>
          </label>
        </div>
        <div class="line-fields">
          <label>Color
            <span class="color-field">
              <input type="color" .value=${colorInputValue(entry.color)} @change=${(event) => this._updateEntity(index, 'color', event.target.value)}>
              <input .value=${entry.color ?? ''} placeholder="#FFC107" @change=${(event) => this._updateEntity(index, 'color', event.target.value)}>
            </span>
          </label>
          <label>Line width<input type="number" min="0.1" step="0.5" .value=${entry.line_width == null ? '2' : String(entry.line_width)} @change=${(event) => this._updateEntity(index, 'line_width', event.target.value)}></label>
          <label>Line style
            <select .value=${entry.line_style ?? 'solid'} @change=${(event) => this._updateEntity(index, 'line_style', event.target.value)}>
              <option value="solid">Solid</option>
              <option value="dashed">Dashed</option>
            </select>
          </label>
          <label class="checkbox"><input type="checkbox" .checked=${entry.fill === true} @change=${(event) => this._updateEntity(index, 'fill', event.target.checked)}>Fill area</label>
        </div>
      </div>
    `;
  }

  render() {
    return html`
      <div class="section">
        <div class="header"><h3>Time window</h3></div>
        <label>Default visible period<input .value=${this._config.time_window ?? '24h'} placeholder="72h" @change=${(event) => this._updateTop('time_window', event.target.value)}></label>
        <div class="hint">Use m, h, d, or w; accepted range: 15m–365d.</div>
        <label class="checkbox"><input type="checkbox" .checked=${this._config.optimize_data === true} @change=${(event) => this._updateBoolean('optimize_data', event.target.checked)}>Optimize data for the visible resolution</label>
        <div class="hint">Uses pixel-aware min/max reduction and Recorder statistics when enabled.</div>
      </div>

      <div class="section">
        <div class="header"><h3>Left axis</h3></div>
        ${this._renderAxis('left', this._config.left_axis)}
      </div>

      <div class="section">
        <div class="header">
          <h3>Right axis</h3>
          ${this._config.right_axis
            ? html`<button class="danger" @click=${this._removeRightAxis}>Remove axis</button>`
            : html`<button @click=${this._enableRightAxis}>Add axis</button>`}
        </div>
        ${this._config.right_axis ? this._renderAxis('right', this._config.right_axis) : html`<div class="empty">Optional secondary vertical axis.</div>`}
      </div>

      <div class="section">
        <div class="header"><h3>Hidden axis</h3></div>
        <div class="hidden-axis-fields">
          <label>Minimum<input type="number" step="any" .value=${String(this._config.hidden_axis?.min ?? 0)} @change=${(event) => this._updateAxis('hidden', 'min', event.target.value)}></label>
          <label>Maximum<input type="number" step="any" .value=${String(this._config.hidden_axis?.max ?? 1)} @change=${(event) => this._updateAxis('hidden', 'max', event.target.value)}></label>
        </div>
        <div class="hint">This scale is available to traces but is never drawn on the graph.</div>
      </div>

      <div class="section">
        <div class="header">
          <h3>Entities</h3>
          <button @click=${this._addEntity}>Add entity</button>
        </div>
        ${this._config.entities.length
          ? this._config.entities.map((entry, index) => this._renderEntity(entry, index))
          : html`<div class="empty">Add at least one numeric or boolean entity.</div>`}
      </div>
    `;
  }
}

if (!customElements.get('mo-graph-editor')) customElements.define('mo-graph-editor', MoGraphEditor);
