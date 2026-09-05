import { LitElement, css, html } from 'lit';
import '../grid-container-editor.js';

const ALIGNMENTS = ['start', 'center', 'end', 'stretch'];
const BUILT_IN_TYPES = [
  'button', 'entities', 'entity', 'gauge', 'glance', 'history-graph',
  'markdown', 'picture-entity', 'sensor', 'thermostat', 'tile', 'weather-forecast',
];
const BUILT_IN_STUBS = {
  button: { entity: 'sun.sun' },
  entities: { entities: [] },
  entity: { entity: 'sun.sun' },
  gauge: { entity: 'sensor.example' },
  glance: { entities: [] },
  'history-graph': { entities: [] },
  markdown: { content: 'Window content' },
  'picture-entity': { entity: 'sun.sun' },
  sensor: { entity: 'sensor.example' },
  thermostat: { entity: 'climate.example' },
  tile: { entity: 'sun.sun' },
  'weather-forecast': { entity: 'weather.example' },
};

const cloneConfig = (config) => ({ ...config, card: config.card ? { ...config.card } : undefined });

export class MoWindowEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  static styles = css`
    :host { display: block; }
    .section { margin-top: 20px; }
    h3 { margin: 0 0 12px; color: var(--primary-text-color); font: var(--ha-font-body-medium); }
    .fields { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; }
    label { display: grid; gap: 4px; color: var(--secondary-text-color); font-size: 12px; }
    select {
      box-sizing: border-box; width: 100%; padding: 8px; color: var(--primary-text-color);
      background: var(--card-background-color); border: 1px solid var(--divider-color);
      border-radius: 4px; font: inherit;
    }
    .card-editor { padding: 12px; border: 1px solid var(--divider-color); border-radius: 8px; }
    mo-nested-card-editor { display: block; padding-top: 12px; border-top: 1px solid var(--divider-color); }
    @media (max-width: 600px) { .fields { grid-template-columns: 1fr; } }
  `;

  constructor() {
    super();
    this._config = { horizontal_alignment: 'start', vertical_alignment: 'start' };
  }

  setConfig(config) { this._config = cloneConfig(config); }

  get _cardTypes() {
    const custom = (window.customCards ?? []).map((card) => `custom:${card.type}`);
    return [...new Set([...BUILT_IN_TYPES, ...custom])].sort();
  }

  _emit(config) {
    this._config = cloneConfig(config);
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: this._config }, bubbles: true, composed: true,
    }));
  }

  _formChanged(event) { this._emit({ ...this._config, ...event.detail.value }); }

  _setAlignment(property, value) { this._emit({ ...this._config, [property]: value }); }

  _replaceCard(event) { this._emit({ ...this._config, card: event.detail.config }); }

  async _changeCardType(event) {
    const type = event.target.value;
    let stub = { ...(BUILT_IN_STUBS[type] ?? {}) };
    try {
      const constructor = type.startsWith('custom:') ? customElements.get(type.slice(7)) : undefined;
      if (typeof constructor?.getStubConfig === 'function') stub = await constructor.getStubConfig(this.hass);
    } catch (_error) {
      // A minimal type-only config lets the nested editor request required data.
    }
    this._emit({ ...this._config, card: { type, ...stub } });
  }

  render() {
    const schema = [
      { name: 'title', selector: { text: {} } },
      { name: 'icon', selector: { icon: {} } },
      { name: 'entity_description', selector: { text: {} } },
      { name: 'entity', selector: { entity: {} } },
      { name: 'fill_container', default: false, selector: { boolean: {} } },
    ];
    const card = this._config.card ?? { type: 'markdown', content: 'Window content' };
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${schema}
        .computeLabel=${(item) => ({
          title: 'Title', icon: 'Icon', entity_description: 'Entity description', entity: 'Entity',
          fill_container: 'Fill available content area',
        })[item.name]}
        @value-changed=${this._formChanged}
      ></ha-form>
      <div class="section">
        <h3>Content alignment</h3>
        <div class="fields">
          <label>Horizontal alignment
            <select .value=${this._config.horizontal_alignment ?? 'start'}
              @change=${(event) => this._setAlignment('horizontal_alignment', event.target.value)}>
              ${ALIGNMENTS.map((value) => html`<option value=${value}>${value}</option>`)}
            </select>
          </label>
          <label>Vertical alignment
            <select .value=${this._config.vertical_alignment ?? 'start'}
              @change=${(event) => this._setAlignment('vertical_alignment', event.target.value)}>
              ${ALIGNMENTS.map((value) => html`<option value=${value}>${value}</option>`)}
            </select>
          </label>
        </div>
      </div>
      <div class="section">
        <h3>Card</h3>
        <div class="card-editor">
          <label>Card type
            <select .value=${card.type ?? 'markdown'} @change=${this._changeCardType}>
              ${this._cardTypes.map((type) => html`<option value=${type}>${type}</option>`)}
            </select>
          </label>
          <mo-nested-card-editor
            .hass=${this.hass}
            .config=${card}
            @child-config-changed=${this._replaceCard}
          ></mo-nested-card-editor>
        </div>
      </div>
    `;
  }
}

if (!customElements.get('mo-window-editor')) customElements.define('mo-window-editor', MoWindowEditor);
