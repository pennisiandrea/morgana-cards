import { html } from 'lit';
import { getSelectState, getSelectedOption } from './logic.js';

export function renderSelect(card) {
  const state = getSelectState(card);
  const options = Array.isArray(state?.attributes?.options) ? state.attributes.options : [];
  const selected = getSelectedOption(card);
  const unit = state?.attributes?.unit_of_measurement;
  const disabled = card.isDisabled || options.length === 0 ||
    (!card.preview && (!state || ['unavailable', 'unknown'].includes(state.state)));
  const name = state?.attributes?.friendly_name ?? card.config?.text ?? 'Select option';

  return html`
    <select
      class="select-control"
      .value=${selected}
      ?disabled=${disabled}
      @change=${card._activate}
      aria-label=${name}
    >
      ${options.map((option) => html`
        <option value=${option} ?selected=${option === selected}>${unit ? `${option} ${unit}` : option}</option>
      `)}
    </select>
  `;
}
