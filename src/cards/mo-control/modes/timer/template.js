import { html } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';

import {
  ensureTimerClock,
  formatRemainingTime,
  getTimerSnapshot,
  getTimerSwitchIsOn,
} from './logic.js';

export function renderTimer(card) {
  ensureTimerClock(card);
  const snapshot = getTimerSnapshot(card);
  const timerAvailable = card.preview || Boolean(
    snapshot.state && !['unknown', 'unavailable'].includes(snapshot.state.state)
  );
  const switchState = card.hass?.states?.[card.config?.switch_entity];
  const switchOn = getTimerSwitchIsOn(card);
  const switchDisabled = card.isDisabled || (
    !card.preview && (!switchState || ['unknown', 'unavailable'].includes(switchState.state))
  );
  const selectDisabled = card.isDisabled || !timerAvailable || snapshot.durations.length === 0;
  const name = card.config?.text
    ?? snapshot.state?.attributes?.friendly_name
    ?? card.config?.entity
    ?? 'Timer';
  const switchName = switchState?.attributes?.friendly_name
    ?? card.config?.switch_entity
    ?? 'Timer switch';
  const remainingLabel = timerAvailable
    ? formatRemainingTime(snapshot.remaining)
    : '--:--';

  return html`
    <div class="timer-control">
      <div class="timer-status">
        <div class="timer-heading">
          ${card.config?.icon ? html`
            <ha-icon class="timer-icon" .icon=${card.config.icon}></ha-icon>
          ` : ''}
          <span class="timer-name">${name}</span>
          <span class="timer-remaining" aria-live="off">${remainingLabel}</span>
        </div>
        <div
          class="timer-progress ${switchOn ? 'switch-on' : 'switch-off'}"
          role="progressbar"
          aria-label=${`${name} remaining`}
          aria-valuemin="0"
          aria-valuemax=${String(Math.round(snapshot.total))}
          aria-valuenow=${String(Math.round(snapshot.remaining))}
        >
          <span class="timer-progress-value" style=${styleMap({ width: `${snapshot.progress}%` })}></span>
        </div>
      </div>

      <select
        class="select-control timer-duration-select"
        data-timer-action="duration"
        .value=${String(snapshot.selectedDuration)}
        ?disabled=${selectDisabled}
        @change=${card._activate}
        aria-label="Timer duration"
      >
        ${snapshot.durations.map((duration) => html`
          <option
            value=${String(duration.seconds)}
            ?selected=${duration.seconds === snapshot.selectedDuration}
          >${formatRemainingTime(duration.seconds)}</option>
        `)}
      </select>

      <button
        type="button"
        class="switch timer-switch ${switchOn ? 'on' : 'off'}"
        data-timer-action="switch"
        ?disabled=${switchDisabled}
        @click=${card._activate}
        aria-label=${switchName}
        aria-pressed=${String(switchOn)}
      >
        <div class="thumb"><div class="symbol"></div></div>
      </button>
    </div>
  `;
}
