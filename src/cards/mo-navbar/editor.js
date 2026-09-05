import { LitElement, css, html } from 'lit';

const cloneConfig = (config) => ({
  ...config,
  items: (config?.items ?? []).map((item) => ({ ...item })),
});

const BASE_SCHEMA = [
  {
    name: 'entity',
    required: true,
    selector: { entity: { domain: ['input_number', 'number', 'counter'] } },
  },
  { name: 'aria_label', selector: { text: {} } },
];

export class MoNavbarEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  static styles = css`
    :host { display: block; }
    .section { margin-top: 20px; }
    .header, .actions { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
    .header { margin-bottom: 12px; }
    h3 { margin: 0; color: var(--primary-text-color); font: var(--ha-font-body-medium); }
    .title { flex: 1; min-width: 100px; overflow: hidden; text-overflow: ellipsis; font-weight: 500; }
    .item-entry { margin-top: 12px; padding: 12px; border: 1px solid var(--divider-color); border-radius: 8px; }
    .fields { display: grid; grid-template-columns: 1fr 1fr 120px; gap: 8px; }
    label { display: grid; gap: 4px; color: var(--secondary-text-color); font-size: 12px; }
    input { box-sizing: border-box; width: 100%; padding: 8px; color: var(--primary-text-color); background: var(--card-background-color); border: 1px solid var(--divider-color); border-radius: 4px; font: inherit; }
    button { padding: 7px 10px; cursor: pointer; color: var(--primary-color); background: transparent; border: 1px solid var(--divider-color); border-radius: 4px; }
    button.danger { color: var(--error-color); }
    button:disabled { opacity: .45; cursor: default; }
    .empty { margin: 6px 0; color: var(--secondary-text-color); font-size: 13px; }
    @media (max-width: 600px) { .fields { grid-template-columns: 1fr; } }
  `;

  constructor() {
    super();
    this._config = { items: [] };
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

  _updateBase(event) {
    event.stopPropagation();
    this._emit({ ...this._config, ...event.detail.value, items: this._config.items });
  }

  _updateItem(index, property, rawValue) {
    const items = [...this._config.items];
    const item = { ...items[index] };
    if (property === 'value') {
      if (rawValue === '') delete item.value;
      else item.value = Number(rawValue);
    } else {
      const value = rawValue.trim();
      if (value) item[property] = value;
      else delete item[property];
    }
    items[index] = item;
    this._emit({ ...this._config, items });
  }

  _moveItem(index, offset) {
    const destination = index + offset;
    if (destination < 0 || destination >= this._config.items.length) return;
    const items = [...this._config.items];
    [items[index], items[destination]] = [items[destination], items[index]];
    this._emit({ ...this._config, items });
  }

  _removeItem(index) {
    this._emit({
      ...this._config,
      items: this._config.items.filter((_, itemIndex) => itemIndex !== index),
    });
  }

  _addItem() {
    const usedValues = this._config.items
      .map((item) => Number(item.value))
      .filter(Number.isFinite);
    const value = usedValues.length ? Math.max(...usedValues) + 1 : 1;
    const number = this._config.items.length + 1;
    this._emit({
      ...this._config,
      items: [
        ...this._config.items,
        { text: `Section ${number}`, icon: `mdi:numeric-${Math.min(number, 9)}-circle-outline`, value },
      ],
    });
  }

  _renderItem(item, index) {
    return html`
      <div class="item-entry">
        <div class="header">
          <span class="title">${index + 1}. ${item.text || item.icon || 'Item'}</span>
          <div class="actions">
            <button ?disabled=${index === 0} @click=${() => this._moveItem(index, -1)}>Up</button>
            <button ?disabled=${index === this._config.items.length - 1} @click=${() => this._moveItem(index, 1)}>Down</button>
            <button class="danger" @click=${() => this._removeItem(index)}>Delete</button>
          </div>
        </div>
        <div class="fields">
          <label>Text<input .value=${item.text ?? ''} @change=${(event) => this._updateItem(index, 'text', event.target.value)}></label>
          <label>Icon<input .value=${item.icon ?? ''} placeholder="mdi:home" @change=${(event) => this._updateItem(index, 'icon', event.target.value)}></label>
          <label>Numeric value<input type="number" step="any" .value=${item.value == null ? '' : String(item.value)} @change=${(event) => this._updateItem(index, 'value', event.target.value)}></label>
        </div>
      </div>
    `;
  }

  render() {
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${BASE_SCHEMA}
        .computeLabel=${(schema) => ({
          entity: 'Numeric entity',
          aria_label: 'Accessible navigation label',
        })[schema.name]}
        @value-changed=${this._updateBase}
      ></ha-form>
      <div class="section">
        <div class="header">
          <h3>Navigation items</h3>
          <span class="title"></span>
          <button @click=${this._addItem}>Add item</button>
        </div>
        ${this._config.items.length
          ? this._config.items.map((item, index) => this._renderItem(item, index))
          : html`<div class="empty">Add at least one navigation item.</div>`}
      </div>
    `;
  }
}

if (!customElements.get('mo-navbar-editor')) {
  customElements.define('mo-navbar-editor', MoNavbarEditor);
}
