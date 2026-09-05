import { LitElement, css, html, nothing } from 'lit';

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
  markdown: { content: 'New card' },
  'picture-entity': { entity: 'sun.sun' },
  sensor: { entity: 'sensor.example' },
  thermostat: { entity: 'climate.example' },
  tile: { entity: 'sun.sun' },
  'weather-forecast': { entity: 'weather.example' },
};

const cloneConfig = (config) => ({
  ...config,
  cards: (config.cards ?? []).map((card) => ({ ...card })),
});

const areasToText = (areas) => Array.isArray(areas)
  ? areas.map((row) => Array.isArray(row) ? row.join(' ') : row).join('\n')
  : '';

function textToAreas(value) {
  const rows = value.split('\n').map((row) => row.trim()).filter(Boolean);
  if (!rows.length) return undefined;
  return rows.map((row) => {
    const cells = row.split(/\s+/);
    return cells.length === 1 ? cells[0] : cells;
  });
}

class MoNestedCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    _editor: { state: true },
    _form: { state: true },
    _error: { state: true },
  };

  createRenderRoot() {
    return this;
  }

  updated(changed) {
    if (changed.has('config')) {
      const oldConfig = changed.get('config');
      const typeChanged = oldConfig?.type !== this.config?.type;
      const editorMissing = !this._editor && !this._form && !this._error;

      if (typeChanged || editorMissing) {
        this._loadEditor();
      } else if (this._editor && !this._skipNextConfigSync) {
        this._editor.setConfig(this.config);
      }

      this._skipNextConfigSync = false;
    }
    if (changed.has('hass') && this._editor) this._editor.hass = this.hass;
  }

  async _loadEditor() {
    const version = (this._version ?? 0) + 1;
    this._version = version;
    this._editor = undefined;
    this._form = undefined;
    this._error = undefined;

    try {
      const helpers = await window.loadCardHelpers();
      const card = helpers.createCardElement(this.config);
      const constructor = card.constructor;

      if (typeof constructor.getConfigElement === 'function') {
        const editor = await constructor.getConfigElement();
        if (version !== this._version) return;
        editor.hass = this.hass;
        editor.setConfig(this.config);
        editor.addEventListener('config-changed', (event) => {
          event.stopPropagation();
          this._emit(event.detail.config);
        });
        this._editor = editor;
        return;
      }

      if (typeof constructor.getConfigForm === 'function') {
        const form = await constructor.getConfigForm();
        if (version !== this._version) return;
        this._form = form;
        return;
      }

      throw new Error(`The card ${this.config.type} does not expose a visual editor.`);
    } catch (error) {
      if (version === this._version) {
        this._error = error instanceof Error ? error.message : String(error);
      }
    }
  }

  _emit(config) {
    this._skipNextConfigSync = true;
    this.dispatchEvent(new CustomEvent('child-config-changed', {
      detail: { config }, bubbles: true, composed: true,
    }));
  }

  _formChanged(event) {
    event.stopPropagation();
    this._emit(event.detail.value);
  }

  render() {
    if (this._editor) return html`${this._editor}`;
    if (this._form) {
      return html`
        <ha-form
          .hass=${this.hass}
          .data=${this.config}
          .schema=${this._form.schema}
          .computeLabel=${this._form.computeLabel}
          .computeHelper=${this._form.computeHelper}
          @value-changed=${this._formChanged}
        ></ha-form>
      `;
    }
    if (this._error) return html`<div class="child-error">${this._error}</div>`;
    return html`<div class="child-loading">Loading editor…</div>`;
  }
}

if (!customElements.get('mo-nested-card-editor')) {
  customElements.define('mo-nested-card-editor', MoNestedCardEditor);
}

export class MoGridContainerEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _newCardType: { state: true },
    _collapsedCards: { state: true },
  };

  static styles = css`
    :host { display: block; }
    .section { margin-top: 20px; }
    h3 { margin: 0 0 12px; font: var(--ha-font-body-medium); color: var(--primary-text-color); }
    .help, .empty, .child-loading { margin: 6px 0; color: var(--secondary-text-color); font-size: 13px; }
    .child-error { margin: 10px 0; color: var(--error-color); }
    textarea, input, select {
      box-sizing: border-box; width: 100%; padding: 8px; color: var(--primary-text-color);
      background: var(--card-background-color); border: 1px solid var(--divider-color);
      border-radius: 4px; font: inherit;
    }
    textarea { min-height: 72px; resize: vertical; font-family: monospace; }
    .card-entry { margin-top: 12px; padding: 12px; border: 1px solid var(--divider-color); border-radius: 8px; }
    .card-header { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
    .card-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; font-weight: 500; }
    .actions, .add-row { display: flex; flex-wrap: wrap; gap: 6px; }
    .add-row select { flex: 1 1 220px; width: auto; }
    button {
      padding: 7px 10px; cursor: pointer; color: var(--primary-color);
      background: transparent; border: 1px solid var(--divider-color); border-radius: 4px;
    }
    button.danger { color: var(--error-color); }
    button:disabled { opacity: .45; cursor: default; }
    .properties { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-bottom: 14px; }
    label { display: grid; gap: 4px; color: var(--secondary-text-color); font-size: 12px; }
    .checkbox-property { display: flex; grid-column: 1 / -1; align-items: center; gap: 8px; }
    .checkbox-property input { width: auto; padding: 0; }
    mo-nested-card-editor { display: block; padding-top: 12px; border-top: 1px solid var(--divider-color); }
    @media (max-width: 600px) { .properties { grid-template-columns: 1fr; } }
  `;

  constructor() {
    super();
    this._config = { cards: [] };
    this._newCardType = 'markdown';
    this._collapsedCards = new Set();
  }

  setConfig(config) {
    this._config = cloneConfig(config);

    if (!this._collapseInitialized) {
      this._collapsedCards = new Set(
        this._config.cards.map((_, index) => index)
      );
      this._collapseInitialized = true;
    }
  }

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

  _formChanged(event) {
    this._emit({ ...this._config, ...event.detail.value });
  }

  _areasChanged(event) {
    const areas = textToAreas(event.target.value);
    const config = { ...this._config };
    if (areas) config.areas = areas;
    else delete config.areas;
    this._emit(config);
  }

  _replaceCard(index, childConfig) {
    const placement = Object.fromEntries(
      ['mo-area', 'mo-horizontal_alignment', 'mo-vertical_alignment', 'mo-fill_container']
        .filter((key) => key in this._config.cards[index])
        .map((key) => [key, this._config.cards[index][key]])
    );
    const cards = [...this._config.cards];
    cards[index] = { ...childConfig, ...placement };
    this._emit({ ...this._config, cards });
  }

  _setCardProperty(index, property, value) {
    const card = { ...this._config.cards[index] };
    if (value.trim()) card[property] = value.trim();
    else delete card[property];
    const cards = [...this._config.cards];
    cards[index] = card;
    this._emit({ ...this._config, cards });
  }

  _setCardBoolean(index, property, value) {
    const card = { ...this._config.cards[index] };
    if (value) card[property] = true;
    else delete card[property];
    const cards = [...this._config.cards];
    cards[index] = card;
    this._emit({ ...this._config, cards });
  }

  _moveCard(index, offset) {
    const destination = index + offset;
    if (destination < 0 || destination >= this._config.cards.length) return;
    const cards = [...this._config.cards];
    [cards[index], cards[destination]] = [cards[destination], cards[index]];
    const collapsed = new Set(this._collapsedCards);
    const sourceCollapsed = collapsed.has(index);
    const destinationCollapsed = collapsed.has(destination);
    collapsed.delete(index);
    collapsed.delete(destination);
    if (sourceCollapsed) collapsed.add(destination);
    if (destinationCollapsed) collapsed.add(index);
    this._collapsedCards = collapsed;
    this._emit({ ...this._config, cards });
  }

  _duplicateCard(index) {
    const cards = [...this._config.cards];
    cards.splice(index + 1, 0, { ...cards[index] });
    const collapsed = new Set(
      [...this._collapsedCards].map((cardIndex) => cardIndex > index ? cardIndex + 1 : cardIndex)
    );
    if (this._collapsedCards.has(index)) collapsed.add(index + 1);
    this._collapsedCards = collapsed;
    this._emit({ ...this._config, cards });
  }

  _removeCard(index) {
    this._collapsedCards = new Set(
      [...this._collapsedCards]
        .filter((cardIndex) => cardIndex !== index)
        .map((cardIndex) => cardIndex > index ? cardIndex - 1 : cardIndex)
    );
    this._emit({ ...this._config, cards: this._config.cards.filter((_, i) => i !== index) });
  }

  _toggleCard(index) {
    const collapsed = new Set(this._collapsedCards);
    if (collapsed.has(index)) collapsed.delete(index);
    else collapsed.add(index);
    this._collapsedCards = collapsed;
  }

  async _addCard() {
    const type = this._newCardType;
    let stub = { ...(BUILT_IN_STUBS[type] ?? {}) };
    try {
      const tag = type.startsWith('custom:') ? type.slice(7) : undefined;
      const constructor = tag ? customElements.get(tag) : undefined;
      if (typeof constructor?.getStubConfig === 'function') {
        stub = await constructor.getStubConfig(this.hass);
      }
    } catch (_error) {
      // A minimal type-only config lets the child editor request required data.
    }
    this._emit({ ...this._config, cards: [...this._config.cards, { type, ...stub }] });
  }

  _renderCard(card, index) {
    return html`
      <div class="card-entry">
        <div class="card-header">
          <span class="card-title">${index + 1}. ${card.type ?? 'Card without type'}</span>
          <div class="actions">
            <button
              aria-expanded=${String(!this._collapsedCards.has(index))}
              @click=${() => this._toggleCard(index)}
            >${this._collapsedCards.has(index) ? 'Expand' : 'Collapse'}</button>
            <button ?disabled=${index === 0} @click=${() => this._moveCard(index, -1)}>Up</button>
            <button ?disabled=${index === this._config.cards.length - 1} @click=${() => this._moveCard(index, 1)}>Down</button>
            <button @click=${() => this._duplicateCard(index)}>Duplicate</button>
            <button class="danger" @click=${() => this._removeCard(index)}>Delete</button>
          </div>
        </div>
        <div class="properties">
          <label>Area
            <input .value=${card['mo-area'] ?? ''} @change=${(event) => this._setCardProperty(index, 'mo-area', event.target.value)}>
          </label>
          <label>Horizontal alignment
            <select .value=${card['mo-horizontal_alignment'] ?? ''} @change=${(event) => this._setCardProperty(index, 'mo-horizontal_alignment', event.target.value)}>
              <option value="">Grid default</option>
              ${['start', 'center', 'end', 'stretch'].map((value) => html`<option value=${value}>${value}</option>`)}
            </select>
          </label>
          <label>Vertical alignment
            <select .value=${card['mo-vertical_alignment'] ?? ''} @change=${(event) => this._setCardProperty(index, 'mo-vertical_alignment', event.target.value)}>
              <option value="">Grid default</option>
              ${['start', 'center', 'end', 'stretch'].map((value) => html`<option value=${value}>${value}</option>`)}
            </select>
          </label>
          <label class="checkbox-property">
            <input type="checkbox" .checked=${card['mo-fill_container'] ?? false}
              @change=${(event) => this._setCardBoolean(index, 'mo-fill_container', event.target.checked)}>
            <span>Fill complete grid area</span>
          </label>
        </div>
        ${this._collapsedCards.has(index)
          ? nothing
          : html`
              <mo-nested-card-editor
                .hass=${this.hass}
                .config=${card}
                @child-config-changed=${(event) => this._replaceCard(index, event.detail.config)}
              ></mo-nested-card-editor>
            `}
      </div>
    `;
  }

  render() {
    const schema = [
      { name: 'title', selector: { text: {} } },
      { name: 'icon', selector: { icon: {} } },
      { name: 'entity_description', selector: { text: {} } },
      { name: 'entity', selector: { entity: {} } },
      { name: 'columns', selector: { text: {} } },
      { name: 'rows', selector: { text: {} } },
    ];
    return html`
      <ha-form
        .hass=${this.hass} .data=${this._config} .schema=${schema}
        .computeLabel=${(item) => ({
          title: 'Title', icon: 'Icon', entity_description: 'Entity description',
          entity: 'Entity', columns: 'Grid columns', rows: 'Grid rows',
        })[item.name]}
        @value-changed=${this._formChanged}
      ></ha-form>
      <div class="section">
        <h3>Grid areas</h3>
        <textarea .value=${areasToText(this._config.areas)} @change=${this._areasChanged}></textarea>
        <div class="help">One row per line; separate area names with spaces. Use . for an empty cell.</div>
      </div>
      <div class="section">
        <h3>Cards</h3>
        ${this._config.cards.length
          ? this._config.cards.map((card, index) => this._renderCard(card, index))
          : html`<div class="empty">No cards configured.</div>`}
        <div class="add-row">
          <select .value=${this._newCardType} @change=${(event) => { this._newCardType = event.target.value; }}>
            ${this._cardTypes.map((type) => html`<option value=${type}>${type}</option>`)}
          </select>
          <button @click=${this._addCard}>Add card</button>
        </div>
      </div>
    `;
  }
}
