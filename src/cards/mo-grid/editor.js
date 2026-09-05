import { html } from 'lit';
import { MoGridContainerEditor } from '../grid-container-editor.js';

const areasToText = (areas) => Array.isArray(areas)
  ? areas.map((row) => Array.isArray(row) ? row.join(' ') : row).join('\n')
  : '';

export class MoGridEditor extends MoGridContainerEditor {
  setConfig(config) {
    const placementProperties = new Set([
      'mo-area',
      'mo-horizontal_alignment',
      'mo-vertical_alignment',
      'mo-fill_container',
    ]);
    const cards = (config.cards ?? []).map((card) => Object.fromEntries(
      Object.entries(card).filter(([key]) => placementProperties.has(key) || !key.startsWith('mo-'))
    ));

    super.setConfig({
      type: config.type,
      ...(config.columns != null ? { columns: config.columns } : {}),
      ...(config.rows != null ? { rows: config.rows } : {}),
      ...(config.areas != null ? { areas: config.areas } : {}),
      ...(config.padding != null ? { padding: config.padding } : {}),
      horizontal_alignment: config.horizontal_alignment ?? 'start',
      vertical_alignment: config.vertical_alignment ?? 'start',
      cards,
    });
  }

  render() {
    const schema = [
      { name: 'columns', selector: { text: {} } },
      { name: 'rows', selector: { text: {} } },
      { name: 'padding', selector: { text: {} } },
      {
        name: 'horizontal_alignment',
        selector: {
          select: {
            mode: 'dropdown',
            options: ['start', 'center', 'end', 'stretch']
              .map((value) => ({ label: value, value })),
          },
        },
      },
      {
        name: 'vertical_alignment',
        selector: {
          select: {
            mode: 'dropdown',
            options: ['start', 'center', 'end', 'stretch']
              .map((value) => ({ label: value, value })),
          },
        },
      },
    ];

    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${schema}
        .computeLabel=${(item) => ({
          columns: 'Grid columns',
          rows: 'Grid rows',
          padding: 'Padding',
          horizontal_alignment: 'Horizontal alignment',
          vertical_alignment: 'Vertical alignment',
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

if (!customElements.get('mo-grid-editor')) customElements.define('mo-grid-editor', MoGridEditor);
