import { html, nothing } from 'lit';

export function renderIcon(card) {
  const icon = card.config?.icon;
  const disabled = card.isDisabled || !card.config?.tap_action;

  return html`
    <button
      type="button"
      class="icon-button"
      ?disabled=${disabled}
      @click=${card._activate}
      aria-label=${card.config?.text || 'Icon action'}
    >
      ${icon
        ? html`<ha-icon class="icon-mode-icon" .icon=${icon}></ha-icon>`
        : nothing}
    </button>
  `;
}
