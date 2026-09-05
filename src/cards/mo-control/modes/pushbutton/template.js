import { html, nothing } from 'lit';


export function renderPushbutton(card) {

  const name =
    card.config?.text ||
    'Morgana Push Button';

  const icon =
    card.config?.button_icon;

  const disabled =
    card.isDisabled ||
    (!card.preview && !card.config?.tap_action);

  return html`
    <button
      type="button"
      class="pushbutton"
      ?disabled=${disabled}
      @click=${card._activate}
      aria-label=${name}
    >

      ${icon
        ? html`
            <ha-icon
              class="pushbutton-icon"
              .icon=${icon}
            ></ha-icon>
          `
        : nothing
      }

    </button>
  `;
}
