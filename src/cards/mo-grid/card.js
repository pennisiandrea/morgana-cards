import { LitElement, html, nothing } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';

import { gridStyle } from './style.js';
import './editor.js';

const ALIGNMENTS = new Set(['start', 'center', 'end', 'stretch']);

const GRID_PROPERTIES = {
  columns: 'grid-template-columns',
  rows: 'grid-template-rows',
};

function normalizeAlignment(value, property) {
  const alignment = value ?? 'start';
  if (!ALIGNMENTS.has(alignment)) {
    throw new Error(`mo-grid ${property} must be start, center, end, or stretch.`);
  }
  return alignment;
}

function normalizeAreaAlignment(value, property) {
  if (value == null) return undefined;
  if (!ALIGNMENTS.has(value)) {
    throw new Error(`mo-grid ${property} must be start, center, end, or stretch.`);
  }
  return value;
}

function normalizePadding(value) {
  if (value == null || value === '') return undefined;
  if (typeof value === 'number') {
    if (Number.isFinite(value) && value >= 0) return `${value}px`;
    throw new Error('mo-grid padding must be a non-negative number or CSS padding value.');
  }
  const padding = String(value).trim();
  if (!padding) return undefined;
  return padding;
}

function normalizeAreas(areas) {
  if (!Array.isArray(areas) || areas.length === 0) {
    throw new Error('mo-grid areas must be a non-empty list.');
  }

  const explicitRows = areas.filter(Array.isArray);
  const columnCount = explicitRows[0]?.length ?? 1;

  if (columnCount === 0) {
    throw new Error('mo-grid area rows cannot be empty.');
  }

  for (const row of explicitRows) {
    if (row.length !== columnCount) {
      throw new Error('All explicit mo-grid area rows must have the same number of cells.');
    }
  }

  return areas.map((row, rowIndex) => {
    const cells = Array.isArray(row) ? row : Array(columnCount).fill(row);
    if (cells.some((cell) => typeof cell !== 'string' || cell.trim() === '')) {
      throw new Error(`mo-grid areas row ${rowIndex + 1} contains an invalid cell.`);
    }
    return `"${cells.map((cell) => cell.trim()).join(' ')}"`;
  }).join('\n');
}

export class MoGrid extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    _cards: { state: true },
    _error: { state: true },
  };

  static styles = gridStyle;

  static async getConfigElement() {
    return document.createElement('mo-grid-editor');
  }

  constructor() {
    super();
    this._cards = [];
    this._error = undefined;
    this._configVersion = 0;
  }

  setConfig(config) {
    if (!config || !Array.isArray(config.cards)) {
      throw new Error('mo-grid requires a cards array.');
    }
    if ('layout' in config) {
      throw new Error('mo-grid does not support layout. Use columns, rows, and areas at the top level.');
    }
    if (config.cards.some((card) => card['mo-area']) && config.areas == null) {
      throw new Error('mo-grid requires areas when a child uses mo-area.');
    }
    config.cards.forEach((card, index) => {
      normalizeAreaAlignment(card['mo-horizontal_alignment'], `cards[${index}].mo-horizontal_alignment`);
      normalizeAreaAlignment(card['mo-vertical_alignment'], `cards[${index}].mo-vertical_alignment`);
      if ('mo-fill_container' in card && typeof card['mo-fill_container'] !== 'boolean') {
        throw new Error(`mo-grid cards[${index}].mo-fill_container must be true or false.`);
      }
    });
    const padding = normalizePadding(config.padding);
    this.config = {
      type: config.type,
      ...(config.columns != null ? { columns: config.columns } : {}),
      ...(config.rows != null ? { rows: config.rows } : {}),
      ...(config.areas != null ? { areas: config.areas } : {}),
      ...(padding != null ? { padding } : {}),
      horizontal_alignment: normalizeAlignment(config.horizontal_alignment, 'horizontal_alignment'),
      vertical_alignment: normalizeAlignment(config.vertical_alignment, 'vertical_alignment'),
      normalizedAreas: config.areas == null ? undefined : normalizeAreas(config.areas),
      cards: [...config.cards],
    };
    this._createCards(this.config.cards, ++this._configVersion);
  }

  set hass(value) {
    const oldValue = this._hass;
    this._hass = value;
    for (const entry of this._cards ?? []) entry.element.hass = value;
    this.requestUpdate('hass', oldValue);
  }

  get hass() {
    return this._hass;
  }

  async _createCards(cardConfigs, version) {
    this._error = undefined;
    try {
      const helpers = await window.loadCardHelpers();
      const cards = cardConfigs.map((cardConfig) => {
        const area = cardConfig['mo-area'];
        const horizontalAlignment = cardConfig['mo-horizontal_alignment'];
        const verticalAlignment = cardConfig['mo-vertical_alignment'];
        const fillsContainer = cardConfig['mo-fill_container'] ?? false;
        const childConfig = Object.fromEntries(
          Object.entries(cardConfig).filter(([key]) => !key.startsWith('mo-'))
        );
        const element = helpers.createCardElement(childConfig);
        element.hass = this.hass;
        return { element, area, horizontalAlignment, verticalAlignment, fillsContainer };
      });
      if (version === this._configVersion) this._cards = cards;
    } catch (error) {
      if (version === this._configVersion) {
        this._cards = [];
        this._error = error instanceof Error ? error.message : String(error);
      }
    }
  }

  get _gridStyles() {
    const styles = Object.fromEntries(
      Object.entries(GRID_PROPERTIES)
        .filter(([property]) => this.config?.[property] != null)
        .map(([property, cssProperty]) => [cssProperty, String(this.config[property])])
    );
    if (this.config?.normalizedAreas != null) styles['grid-template-areas'] = this.config.normalizedAreas;
    return styles;
  }

  render() {
    if (!this.config) return nothing;
    return html`
      <ha-card style=${styleMap(this.config.padding == null
        ? {}
        : { '--mo-grid-padding': this.config.padding })}>
        <div class="grid" style=${styleMap(this._gridStyles)}>
          ${this._cards.map((entry) => html`
            <div class="grid-item" style=${styleMap({
              ...(entry.area ? { 'grid-area': entry.area } : {}),
            })}>
              <div class="grid-item-aligner ${entry.fillsContainer ? 'fills-container' : ''}" style=${styleMap({
                'justify-self': entry.fillsContainer
                  ? 'stretch'
                  : entry.horizontalAlignment ?? this.config.horizontal_alignment,
                'align-self': entry.fillsContainer
                  ? 'stretch'
                  : entry.verticalAlignment ?? this.config.vertical_alignment,
              })}>${entry.element}</div>
            </div>
          `)}
          ${this._error ? html`<div class="error" role="alert">${this._error}</div>` : nothing}
        </div>
      </ha-card>
    `;
  }

  getCardSize() {
    return 1;
  }

  static getStubConfig() {
    return {
      columns: '1fr',
      rows: 'auto',
      horizontal_alignment: 'start',
      vertical_alignment: 'start',
      areas: ['main'],
      cards: [{ type: 'markdown', content: 'Morgana Grid', 'mo-area': 'main' }],
    };
  }
}

if (!customElements.get('mo-grid')) customElements.define('mo-grid', MoGrid);
