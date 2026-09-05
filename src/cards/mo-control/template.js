import { html, nothing } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';
import { renderControl } from './modes/index.js';


/** @param {import('./card.js').MoControlCard} card */
export const renderTemplate = (card) => {

  const layout =
    card.config.layout ?? 'no-text';

  const showText =
    !['icon', 'timer'].includes(card.config.mode) && layout !== 'no-text';

  const text =
    card.config.text ?? '';

  const icon =
    card.config.icon;

  const activeColor =
    card.config.active_color;

  const activeColorValue = Array.isArray(activeColor)
    ? `rgb(${activeColor.join(', ')})`
    : activeColor;

  const cardStyles = activeColorValue
    ? { '--mo-control-active-color': activeColorValue }
    : {};

  const sizeClass = card.config.dynamic_size
    ? 'dynamic-size'
    : 'fixed-size';

  return html`

    <ha-card
      class="${layout} mode-${card.config.mode} ${sizeClass}"
      style=${styleMap(cardStyles)}
    >

      ${showText
        ? html`
            <div class="text-container">

              ${icon
                ? html`
                    <ha-icon
                      class="text-icon"
                      .icon=${icon}
                    ></ha-icon>
                  `
                : nothing
              }

              <span class="text">
                ${text}
              </span>

            </div>
          `
        : nothing
      }

      <div class="control-container ${card.isDisabled ? 'disabled' : ''}">
        <div class="control-visual">
          ${renderControl(card)}

          ${card.isDisabled && card.config.disable.showicon
            ? html`
                <ha-icon
                  class="disabled-indicator"
                  .icon=${'mdi:lock'}
                  aria-label="Disabled"
                ></ha-icon>
              `
            : nothing}
        </div>
      </div>

    </ha-card>

  `;
};
