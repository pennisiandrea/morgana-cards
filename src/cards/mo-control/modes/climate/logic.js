import { devLog } from '../../../utils.js';

export const TEMPERATURE_STEP = 0.1;

export function validateClimateConfig(config) {

  if (config.mode !== 'climate') return;

  if (config.step != null) {

    const step = Number(config.step);
    if (!Number.isFinite(step) || step <= 0) {
      throw new Error('mo-control step must be a positive number.');
    }
  }
}

export function getTemperatureStep(card) {

  const step = Number(card.config?.step);
  return Number.isFinite(step) && step > 0 ? step : TEMPERATURE_STEP;
}

function stepPrecision(step) {

  let precision = 0;
  let scaled = step;
  while (precision < 10 && !Number.isInteger(scaled)) {
    scaled *= 10;
    precision += 1;
  }
  return precision;
}

export function getClimateState(card) {
  return card.hass?.states?.[card.config?.entity];
}

export function getTargetTemperature(card) {
  if (card.preview && typeof card._previewState === 'number') {
    return card._previewState;
  }

  const rawValue = getClimateState(card)?.attributes?.temperature;
  if (rawValue == null) return card.preview ? 20 : undefined;
  const value = Number(rawValue);
  return Number.isFinite(value) ? value : undefined;
}

export function adjustTemperature(card, event) {
  const direction = Number(event?.currentTarget?.dataset?.direction);
  const currentTarget = getTargetTemperature(card);

  if (!Number.isFinite(direction) || !Number.isFinite(currentTarget)) return;

  const attributes = getClimateState(card)?.attributes ?? {};
  const minimum = attributes.min_temp == null ? undefined : Number(attributes.min_temp);
  const maximum = attributes.max_temp == null ? undefined : Number(attributes.max_temp);
  const step = getTemperatureStep(card);
  const factor = 10 ** stepPrecision(step);
  let temperature = Math.round((currentTarget + direction * step) * factor) / factor;

  if (Number.isFinite(minimum)) temperature = Math.max(minimum, temperature);
  if (Number.isFinite(maximum)) temperature = Math.min(maximum, temperature);

  if (card.preview) {
    card._previewState = temperature;
    return;
  }

  const entity = card.config?.entity;
  if (!card.hass || !entity) return;

  devLog('mo-climate', 'Set temperature', entity, temperature);
  card.hass.callService('climate', 'set_temperature', {
    entity_id: entity,
    temperature,
  });
}
