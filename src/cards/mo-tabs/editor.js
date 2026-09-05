import { LitElement, css, html, nothing } from 'lit';

const BUILT_IN_TYPES = [
  'button', 'entities', 'entity', 'gauge', 'glance', 'history-graph',
  'markdown', 'picture-entity', 'sensor', 'thermostat', 'tile', 'weather-forecast',
];
const BUILT_IN_STUBS = {
  button: { entity: 'sun.sun' }, entities: { entities: [] }, entity: { entity: 'sun.sun' },
  gauge: { entity: 'sensor.example' }, glance: { entities: [] },
  'history-graph': { entities: [] }, markdown: { content: 'New card' },
  'picture-entity': { entity: 'sun.sun' }, sensor: { entity: 'sensor.example' },
  thermostat: { entity: 'climate.example' }, tile: { entity: 'sun.sun' },
  'weather-forecast': { entity: 'weather.example' },
};

const cloneConfig = (config) => ({
  ...config,
  tabs: (config.tabs ?? []).map((tab) => ({
    ...tab,
    cards: (tab.cards ?? []).map((card) => ({ ...card })),
  })),
});

class MoTabsChildEditor extends LitElement {
  static properties = {
    hass: { attribute: false }, config: { attribute: false },
    _editor: { state: true }, _form: { state: true }, _error: { state: true },
  };

  createRenderRoot() { return this; }

  updated(changed) {
    if (changed.has('config')) {
      const old = changed.get('config');
      if (old?.type !== this.config?.type || (!this._editor && !this._form && !this._error)) {
        this._loadEditor();
      } else if (this._editor && !this._skipSync) {
        this._editor.setConfig(this.config);
      }
      this._skipSync = false;
    }
    if (changed.has('hass') && this._editor) this._editor.hass = this.hass;
  }

  async _loadEditor() {
    const version = (this._version ?? 0) + 1;
    this._version = version;
    this._editor = undefined; this._form = undefined; this._error = undefined;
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
          event.stopPropagation(); this._emit(event.detail.config);
        });
        this._editor = editor;
      } else if (typeof constructor.getConfigForm === 'function') {
        this._form = await constructor.getConfigForm();
      } else {
        throw new Error(`The card ${this.config.type} does not expose a visual editor.`);
      }
    } catch (error) {
      if (version === this._version) this._error = error instanceof Error ? error.message : String(error);
    }
  }

  _emit(config) {
    this._skipSync = true;
    this.dispatchEvent(new CustomEvent('child-config-changed', {
      detail: { config }, bubbles: true, composed: true,
    }));
  }

  render() {
    if (this._editor) return html`${this._editor}`;
    if (this._form) return html`
      <ha-form .hass=${this.hass} .data=${this.config} .schema=${this._form.schema}
        .computeLabel=${this._form.computeLabel} .computeHelper=${this._form.computeHelper}
        @value-changed=${(event) => { event.stopPropagation(); this._emit(event.detail.value); }}
      ></ha-form>`;
    if (this._error) return html`<div class="child-error">${this._error}</div>`;
    return html`<div class="help">Loading editor…</div>`;
  }
}

if (!customElements.get('mo-tabs-child-editor')) {
  customElements.define('mo-tabs-child-editor', MoTabsChildEditor);
}

export class MoTabsEditor extends LitElement {
  static properties = {
    hass: { attribute: false }, _config: { state: true },
    _newCardTypes: { state: true }, _collapsedTabs: { state: true },
    _collapsedCards: { state: true },
  };

  static styles = css`
    :host { display: block; }
    .section { margin-top: 20px; }
    h3 { margin: 0; color: var(--primary-text-color); font: var(--ha-font-body-medium); }
    .help, .empty { margin: 6px 0; color: var(--secondary-text-color); font-size: 13px; }
    .child-error { margin: 10px 0; color: var(--error-color); }
    .tab-entry, .card-entry { margin-top: 12px; padding: 12px; border: 1px solid var(--divider-color); border-radius: 8px; }
    .card-entry { margin-left: 12px; }
    .header, .actions, .add-row { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
    .header { margin-bottom: 12px; }
    .title { flex: 1; min-width: 100px; overflow: hidden; text-overflow: ellipsis; font-weight: 500; }
    .fields { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }
    label { display: grid; gap: 4px; color: var(--secondary-text-color); font-size: 12px; }
    input, select { box-sizing: border-box; width: 100%; padding: 8px; color: var(--primary-text-color); background: var(--card-background-color); border: 1px solid var(--divider-color); border-radius: 4px; font: inherit; }
    .checkbox-field { display: flex; grid-column: 1 / -1; align-items: center; gap: 8px; }
    .checkbox-field input { width: auto; padding: 0; }
    .add-row select { flex: 1 1 220px; width: auto; }
    button { padding: 7px 10px; cursor: pointer; color: var(--primary-color); background: transparent; border: 1px solid var(--divider-color); border-radius: 4px; }
    button.danger { color: var(--error-color); }
    button:disabled { opacity: .45; cursor: default; }
    mo-tabs-child-editor { display: block; padding-top: 12px; border-top: 1px solid var(--divider-color); }
    @media (max-width: 600px) { .fields { grid-template-columns: 1fr; } .card-entry { margin-left: 0; } }
  `;

  constructor() {
    super();
    this._config = { preload: true, tabs: [] };
    this._newCardTypes = {};
    this._collapsedTabs = new Set();
    this._collapsedCards = new Set();
  }

  setConfig(config) {
    this._config = cloneConfig(config);

    if (!this._collapseInitialized) {
      this._collapsedTabs = new Set(
        this._config.tabs.map((_, index) => index)
      );
      this._collapsedCards = new Set(
        this._config.tabs.flatMap((tab, tabIndex) =>
          tab.cards.map((_, cardIndex) => `${tabIndex}:${cardIndex}`)
        )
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

  _setPreload(event) { this._emit({ ...this._config, preload: event.target.checked }); }
  _updateTab(index, property, value) {
    const tabs = [...this._config.tabs];
    const tab = { ...tabs[index] };
    if (value.trim()) tab[property] = value.trim(); else delete tab[property];
    tabs[index] = tab; this._emit({ ...this._config, tabs });
  }
  _setTabBoolean(index, property, value) {
    const tabs = [...this._config.tabs]; const tab = { ...tabs[index] };
    if (value) tab[property] = true; else delete tab[property];
    tabs[index] = tab; this._emit({ ...this._config, tabs });
  }
  _moveTab(index, offset) {
    const destination = index + offset;
    if (destination < 0 || destination >= this._config.tabs.length) return;
    const tabs = [...this._config.tabs];
    [tabs[index], tabs[destination]] = [tabs[destination], tabs[index]];
    this._emit({ ...this._config, tabs });
  }
  _removeTab(index) { this._emit({ ...this._config, tabs: this._config.tabs.filter((_, i) => i !== index) }); }
  _addTab() {
    const number = this._config.tabs.length + 1;
    this._emit({ ...this._config, tabs: [...this._config.tabs, { name: `Tab ${number}`, cards: [] }] });
  }
  _toggleTab(index) {
    const next = new Set(this._collapsedTabs); next.has(index) ? next.delete(index) : next.add(index); this._collapsedTabs = next;
  }
  _toggleCard(tabIndex, cardIndex) {
    const key = `${tabIndex}:${cardIndex}`;
    const next = new Set(this._collapsedCards); next.has(key) ? next.delete(key) : next.add(key); this._collapsedCards = next;
  }
  _replaceCard(tabIndex, cardIndex, childConfig) {
    const tabs = [...this._config.tabs]; const cards = [...tabs[tabIndex].cards];
    cards[cardIndex] = childConfig; tabs[tabIndex] = { ...tabs[tabIndex], cards };
    this._emit({ ...this._config, tabs });
  }
  _moveCard(tabIndex, cardIndex, offset) {
    const destination = cardIndex + offset; const tab = this._config.tabs[tabIndex];
    if (destination < 0 || destination >= tab.cards.length) return;
    const cards = [...tab.cards]; [cards[cardIndex], cards[destination]] = [cards[destination], cards[cardIndex]];
    const tabs = [...this._config.tabs]; tabs[tabIndex] = { ...tab, cards }; this._emit({ ...this._config, tabs });
  }
  _removeCard(tabIndex, cardIndex) {
    const tabs = [...this._config.tabs]; const tab = tabs[tabIndex];
    tabs[tabIndex] = { ...tab, cards: tab.cards.filter((_, index) => index !== cardIndex) };
    this._emit({ ...this._config, tabs });
  }
  async _addCard(tabIndex) {
    const type = this._newCardTypes[tabIndex] ?? 'markdown'; let stub = { ...(BUILT_IN_STUBS[type] ?? {}) };
    try {
      const constructor = type.startsWith('custom:') ? customElements.get(type.slice(7)) : undefined;
      if (typeof constructor?.getStubConfig === 'function') stub = await constructor.getStubConfig(this.hass);
    } catch (_error) { /* The child editor can request missing required data. */ }
    const tabs = [...this._config.tabs]; const tab = tabs[tabIndex];
    tabs[tabIndex] = { ...tab, cards: [...tab.cards, { type, ...stub }] };
    this._emit({ ...this._config, tabs });
  }

  _renderCard(card, tabIndex, cardIndex) {
    const key = `${tabIndex}:${cardIndex}`; const collapsed = this._collapsedCards.has(key);
    return html`<div class="card-entry">
      <div class="header"><span class="title">${cardIndex + 1}. ${card.type ?? 'Card without type'}</span><div class="actions">
        <button @click=${() => this._toggleCard(tabIndex, cardIndex)}>${collapsed ? 'Expand' : 'Collapse'}</button>
        <button ?disabled=${cardIndex === 0} @click=${() => this._moveCard(tabIndex, cardIndex, -1)}>Up</button>
        <button ?disabled=${cardIndex === this._config.tabs[tabIndex].cards.length - 1} @click=${() => this._moveCard(tabIndex, cardIndex, 1)}>Down</button>
        <button class="danger" @click=${() => this._removeCard(tabIndex, cardIndex)}>Delete</button>
      </div></div>
      ${collapsed ? nothing : html`<mo-tabs-child-editor .hass=${this.hass} .config=${card}
        @child-config-changed=${(event) => this._replaceCard(tabIndex, cardIndex, event.detail.config)}></mo-tabs-child-editor>`}
    </div>`;
  }

  _renderTab(tab, index) {
    const collapsed = this._collapsedTabs.has(index);
    return html`<div class="tab-entry">
      <div class="header"><span class="title">${index + 1}. ${tab.name || tab.icon || 'Tab'}</span><div class="actions">
        <button @click=${() => this._toggleTab(index)}>${collapsed ? 'Expand' : 'Collapse'}</button>
        <button ?disabled=${index === 0} @click=${() => this._moveTab(index, -1)}>Up</button>
        <button ?disabled=${index === this._config.tabs.length - 1} @click=${() => this._moveTab(index, 1)}>Down</button>
        <button class="danger" @click=${() => this._removeTab(index)}>Delete</button>
      </div></div>
      ${collapsed ? nothing : html`
        <div class="fields"><label>Name<input .value=${tab.name ?? ''} @change=${(event) => this._updateTab(index, 'name', event.target.value)}></label>
        <label>Icon<input .value=${tab.icon ?? ''} placeholder="mdi:home" @change=${(event) => this._updateTab(index, 'icon', event.target.value)}></label>
        <label class="checkbox-field"><input type="checkbox" .checked=${tab.fill_container ?? false}
          @change=${(event) => this._setTabBoolean(index, 'fill_container', event.target.checked)}>
          <span>Fill available page height (single card only)</span></label></div>
        ${tab.cards.length ? tab.cards.map((card, cardIndex) => this._renderCard(card, index, cardIndex)) : html`<div class="empty">No cards in this tab.</div>`}
        <div class="add-row"><select .value=${this._newCardTypes[index] ?? 'markdown'} @change=${(event) => { this._newCardTypes = { ...this._newCardTypes, [index]: event.target.value }; }}>
          ${this._cardTypes.map((type) => html`<option value=${type}>${type}</option>`)}</select>
          <button @click=${() => this._addCard(index)}>Add card</button></div>`}
    </div>`;
  }

  render() {
    return html`
      <label><span>Preload inactive tabs</span><input type="checkbox" .checked=${this._config.preload ?? true} @change=${this._setPreload}></label>
      <div class="help">Keeps every tab mounted for instant navigation. Disable to reduce resource usage.</div>
      <div class="section"><div class="header"><h3>Tabs</h3><span class="title"></span><button @click=${this._addTab}>Add tab</button></div>
        ${this._config.tabs.length ? this._config.tabs.map((tab, index) => this._renderTab(tab, index)) : html`<div class="empty">Add at least one tab.</div>`}
      </div>`;
  }
}

if (!customElements.get('mo-tabs-editor')) customElements.define('mo-tabs-editor', MoTabsEditor);
