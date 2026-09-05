import { LitElement, html, nothing } from 'lit';

import { tabsStyle } from './style.js';
import './editor.js';

export class MoTabs extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    _activeTab: { state: true },
    _pages: { state: true },
    _error: { state: true },
  };

  static styles = tabsStyle;

  constructor() {
    super();
    this._activeTab = 0;
    this._pages = [];
    this._error = undefined;
    this._configVersion = 0;
  }

  static async getConfigElement() {
    return document.createElement('mo-tabs-editor');
  }

  setConfig(config) {
    if (!config || !Array.isArray(config.tabs) || config.tabs.length === 0) {
      throw new Error('mo-tabs requires a non-empty tabs array.');
    }
    config.tabs.forEach((tab, index) => {
      if (!tab || (!tab.name && !tab.icon)) {
        throw new Error(`mo-tabs tab ${index + 1} requires name, icon, or both.`);
      }
      if (!Array.isArray(tab.cards)) {
        throw new Error(`mo-tabs tab ${index + 1} requires a cards array.`);
      }
      if ('fill_container' in tab && typeof tab.fill_container !== 'boolean') {
        throw new Error(`mo-tabs tab ${index + 1} fill_container must be true or false.`);
      }
    });

    this.config = {
      ...config,
      preload: config.preload ?? true,
      tabs: config.tabs.map((tab) => ({
        ...tab,
        fill_container: tab.fill_container ?? false,
        cards: [...tab.cards],
      })),
    };
    this._activeTab = Math.min(this._activeTab, this.config.tabs.length - 1);
    this._createPages(++this._configVersion);
  }

  set hass(value) {
    const oldValue = this._hass;
    this._hass = value;
    for (const page of this._pages ?? []) {
      for (const element of page.cards) element.hass = value;
    }
    this.requestUpdate('hass', oldValue);
  }

  get hass() { return this._hass; }

  async _createPages(version) {
    this._error = undefined;
    try {
      const helpers = await window.loadCardHelpers();
      const indexes = this.config.preload
        ? this.config.tabs.map((_, index) => index)
        : [this._activeTab];
      const pages = indexes.map((index) => ({
        index,
        cards: this.config.tabs[index].cards.map((cardConfig) => {
          const element = helpers.createCardElement(cardConfig);
          element.hass = this.hass;
          return element;
        }),
      }));
      if (version === this._configVersion) this._pages = pages;
    } catch (error) {
      if (version === this._configVersion) {
        this._pages = [];
        this._error = error instanceof Error ? error.message : String(error);
      }
    }
  }

  _selectTab(index) {
    if (index === this._activeTab) return;
    this._activeTab = index;
    if (!this.config.preload) this._createPages(++this._configVersion);
  }

  _onKeydown(event, index) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const last = this.config.tabs.length - 1;
    const destination = event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : event.key === 'ArrowLeft' ? (index - 1 + this.config.tabs.length) % this.config.tabs.length
      : (index + 1) % this.config.tabs.length;
    this._selectTab(destination);
    this.updateComplete.then(() => this.renderRoot.querySelector(`#mo-tab-${destination}`)?.focus());
  }

  render() {
    if (!this.config) return nothing;
    return html`
      <ha-card>
        <div class="tab-list" role="tablist" aria-label=${this.config.aria_label ?? 'Tabs'}>
          ${this.config.tabs.map((tab, index) => html`
            <button
              id="mo-tab-${index}"
              class="tab ${index === this._activeTab ? 'active' : ''}"
              type="button"
              role="tab"
              aria-selected=${String(index === this._activeTab)}
              aria-controls="mo-panel-${index}"
              tabindex=${index === this._activeTab ? '0' : '-1'}
              @click=${() => this._selectTab(index)}
              @keydown=${(event) => this._onKeydown(event, index)}
            >
              ${tab.icon ? html`<ha-icon class="tab-icon" .icon=${tab.icon}></ha-icon>` : nothing}
              ${tab.name ? html`<span class="tab-label">${tab.name}</span>` : nothing}
            </button>
          `)}
        </div>
        <div class="pages ${this._activeTab === 0 ? 'first-active' : ''}">
          ${this._pages.map((page) => html`
            <div
              id="mo-panel-${page.index}"
              class="page"
              role="tabpanel"
              aria-labelledby="mo-tab-${page.index}"
              ?hidden=${page.index !== this._activeTab}
            >
              ${page.cards.map((card) => html`
                <div class="card-item ${this.config.tabs[page.index].fill_container && page.cards.length === 1
                  ? 'fills-container'
                  : ''}">${card}</div>
              `)}
            </div>
          `)}
          ${this._error ? html`<div class="error" role="alert">${this._error}</div>` : nothing}
        </div>
      </ha-card>
    `;
  }

  getCardSize() { return 1; }
  getGridOptions() { return { columns: 12, rows: 3, min_columns: 1, min_rows: 1 }; }

  static getStubConfig() {
    return {
      preload: true,
      tabs: [
        { name: 'First', icon: 'mdi:numeric-1-circle', cards: [{ type: 'markdown', content: 'First tab' }] },
        { name: 'Second', icon: 'mdi:numeric-2-circle', cards: [{ type: 'markdown', content: 'Second tab' }] },
      ],
    };
  }
}

if (!customElements.get('mo-tabs')) customElements.define('mo-tabs', MoTabs);
