import { LitElement, html, nothing } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';

import { windowStyle } from './style.js';
import './editor.js';

const ALIGNMENTS = new Set(['start', 'center', 'end', 'stretch']);

function normalizeAlignment(value, property) {
  const alignment = value ?? 'start';
  if (!ALIGNMENTS.has(alignment)) {
    throw new Error(`mo-window ${property} must be start, center, end, or stretch.`);
  }
  return alignment;
}

export class MoWindow extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    _card: { state: true },
    _error: { state: true },
    _headerStacked: { state: true },
  };

  static styles = windowStyle;

  static async getConfigElement() {
    return document.createElement('mo-window-editor');
  }

  constructor() {
    super();
    this._card = undefined;
    this._error = undefined;
    this._headerStacked = false;
    this._configVersion = 0;
    this._headerResizeObserver = new ResizeObserver(() => this._updateHeaderLayout());
  }

  setConfig(config) {
    if (!config || !config.card || typeof config.card !== 'object' || Array.isArray(config.card)) {
      throw new Error('mo-window requires a card object.');
    }
    if ('fill_container' in config && typeof config.fill_container !== 'boolean') {
      throw new Error('mo-window fill_container must be true or false.');
    }

    this.config = {
      ...config,
      fill_container: config.fill_container ?? false,
      horizontal_alignment: normalizeAlignment(config.horizontal_alignment, 'horizontal_alignment'),
      vertical_alignment: normalizeAlignment(config.vertical_alignment, 'vertical_alignment'),
      card: { ...config.card },
    };
    this._createCard(this.config.card, ++this._configVersion);
  }

  set hass(value) {
    const oldValue = this._hass;
    this._hass = value;
    if (this._card) this._card.hass = value;
    this.requestUpdate('hass', oldValue);
  }

  get hass() { return this._hass; }

  async _createCard(cardConfig, version) {
    this._error = undefined;
    try {
      const helpers = await window.loadCardHelpers();
      const card = helpers.createCardElement(cardConfig);
      card.hass = this.hass;
      if (version === this._configVersion) this._card = card;
    } catch (error) {
      if (version === this._configVersion) {
        this._card = undefined;
        this._error = error instanceof Error ? error.message : String(error);
      }
    }
  }

  get _showHeader() {
    return Boolean(this.config?.icon || this.config?.title ||
      this.config?.entity_description || this.config?.entity);
  }

  get _entityValue() {
    const entityId = this.config?.entity;
    if (!entityId) return undefined;
    const state = this.hass?.states?.[entityId];
    if (!state) return 'unavailable';
    return this.hass?.formatEntityState?.(state) ?? state.state;
  }

  updated() { this._observeHeader(); }

  disconnectedCallback() {
    this._headerResizeObserver.disconnect();
    super.disconnectedCallback();
  }

  _observeHeader() {
    this._headerResizeObserver.disconnect();
    const header = this.renderRoot.querySelector('.window-header');
    if (!header) return;
    this._headerResizeObserver.observe(header);
    for (const group of header.querySelectorAll('.header-group')) {
      this._headerResizeObserver.observe(group);
    }
    this._updateHeaderLayout();
  }

  _updateHeaderLayout() {
    const header = this.renderRoot.querySelector('.window-header');
    const left = header?.querySelector('.header-left');
    const right = header?.querySelector('.header-right');
    if (!header || !left || !right) {
      if (this._headerStacked) this._headerStacked = false;
      return;
    }
    const gap = Number.parseFloat(getComputedStyle(header).columnGap) || 0;
    const shouldStack = left.scrollWidth + right.scrollWidth + gap > header.clientWidth;
    if (shouldStack !== this._headerStacked) this._headerStacked = shouldStack;
  }

  render() {
    if (!this.config) return nothing;
    const horizontal = this.config.horizontal_alignment;
    const vertical = this.config.vertical_alignment;
    const childFillsContainer = this.config.fill_container;
    const childHorizontal = childFillsContainer ? 'stretch' : horizontal;
    const childVertical = childFillsContainer ? 'stretch' : vertical;
    return html`
      <ha-card>
        ${this._showHeader ? html`
          <div class="window-header ${this._headerStacked ? 'stacked' : ''}">
            ${this.config.icon || this.config.title ? html`
              <div class="header-group header-left">
                ${this.config.icon ? html`<ha-icon class="header-icon" .icon=${this.config.icon}></ha-icon>` : nothing}
                ${this.config.title ? html`<span class="header-title">${this.config.title}</span>` : nothing}
              </div>` : nothing}
            ${this.config.entity_description || this.config.entity ? html`
              <div class="header-group header-right">
                ${this.config.entity_description ? html`<span class="entity-description">${this.config.entity_description}</span>` : nothing}
                ${this.config.entity ? html`<span class="entity-value">${this._entityValue}</span>` : nothing}
              </div>` : nothing}
          </div>` : nothing}
        <div class="window-content">
          ${this._card ? html`
            <div
              class="window-item ${childFillsContainer ? 'fills-container' : ''} ${!childFillsContainer && childHorizontal === 'stretch' ? 'stretch-horizontal' : ''} ${!childFillsContainer && childVertical === 'stretch' ? 'stretch-vertical' : ''}"
              style=${styleMap({
                'justify-items': childHorizontal,
                'align-items': childVertical,
              })}
            >
              ${this._card}
            </div>` : nothing}
          ${this._error ? html`<div class="error" role="alert">${this._error}</div>` : nothing}
        </div>
      </ha-card>
    `;
  }

  getCardSize() { return 1; }

  static getStubConfig() {
    return {
      title: 'Morgana Window',
      horizontal_alignment: 'start',
      vertical_alignment: 'start',
      card: { type: 'markdown', content: 'Window content' },
    };
  }
}

if (!customElements.get('mo-window')) customElements.define('mo-window', MoWindow);
