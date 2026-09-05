import { html } from 'lit';
import { getIsOn } from './logic.js';


export function renderSwitch(card) {

  const entity = card.config?.entity;

  const state = entity
    ? card.hass.states[entity]
    : undefined;

  const isOn =
    getIsOn(card);

  const name =
    state?.attributes?.friendly_name ??
    entity ??
    'Morgana Switch';

  const disabled =
    card.isDisabled ||
    (!card.preview && !entity);

  return html`
    <button
      type="button"
      class="switch ${isOn ? 'on' : 'off'}"
      ?disabled=${disabled}
      @click=${card._activate}
      aria-label=${name}
      aria-pressed=${isOn}
    >

      <div class="thumb">
        <div class="symbol"></div>
      </div>

    </button>
  `;
}
