import { html } from 'lit';
import { getClimateState, getTargetTemperature, getTemperatureStep } from './logic.js';

function formatTemperature(value, unit) {
  if (value == null) return `-- ${unit}`;
  const temperature = Number(value);
  return Number.isFinite(temperature) ? `${temperature.toFixed(1)} ${unit}` : `-- ${unit}`;
}

const STATE_ICONS = {
  off: 'mdi:radiator-off',
  unavailable: 'mdi:alert',
  unknown: 'mdi:alert',
  idle: 'mdi:pause',
  heating: 'mdi:fire',
  cooling: 'mdi:snowflake',
  drying: 'mdi:water-percent',
  fan: 'mdi:fan',
  preheating: 'mdi:fire',
  defrosting: 'mdi:snowflake-melt',
  heat: 'mdi:fire',
  cool: 'mdi:snowflake',
  dry: 'mdi:water-percent',
  fan_only: 'mdi:fan',
  auto: 'mdi:thermostat-auto',
  heat_cool: 'mdi:sun-snowflake-variant',
};

function getControlState(state) {
  if (!state || state.state === 'unavailable' || state.state === 'unknown') {
    return state?.state ?? 'unavailable';
  }
  if (state.state === 'off') return 'off';

  if (state.state === 'heat' || state.state === 'cool') {
    const hvacAction = state.attributes?.hvac_action;
    return ['heating', 'cooling', 'idle'].includes(hvacAction)
      ? hvacAction
      : 'unknown';
  }

  return state.attributes?.hvac_action ?? state.state ?? 'idle';
}

export function renderClimate(card) {
  const state = getClimateState(card);
  const unit = state?.attributes?.temperature_unit ??
    card.hass?.config?.unit_system?.temperature ?? '°C';
  const currentTemperature = state?.attributes?.current_temperature;
  const targetTemperature = getTargetTemperature(card);
  const controlState = getControlState(state);
  const stateIcon = STATE_ICONS[controlState] ?? 'mdi:alert';
  const setpointHidden = controlState === 'off';
  const step = getTemperatureStep(card);
  const disabled = card.isDisabled || !Number.isFinite(targetTemperature) ||
    setpointHidden || (!card.preview && (!state || state.state === 'unavailable'));

  return html`
    <div class="climate-control" aria-label="Climate temperature control">
      <div
        class="climate-target ${setpointHidden ? 'hidden' : ''}"
        aria-hidden=${String(setpointHidden)}
      >
        <div class="climate-setpoint-control">
          <button
            type="button"
            class="climate-adjust"
            data-direction="-1"
            ?disabled=${disabled}
            @click=${card._activate}
            aria-label=${`Decrease target temperature by ${step} degrees`}
          >−</button>
          <output class="climate-target-value" aria-live="polite">
            ${formatTemperature(targetTemperature, unit)}
          </output>
          <button
            type="button"
            class="climate-adjust"
            data-direction="1"
            ?disabled=${disabled}
            @click=${card._activate}
            aria-label=${`Increase target temperature by ${step} degrees`}
          >+</button>
        </div>
      </div>

      <ha-icon
        class="climate-state-icon state-${controlState}"
        .icon=${stateIcon}
        title=${controlState}
        aria-label=${`Climate state: ${controlState}`}
      ></ha-icon>

      <div class="climate-current">
        <output class="climate-current-value">
          ${formatTemperature(currentTemperature, unit)}
        </output>
      </div>
    </div>
  `;
}
