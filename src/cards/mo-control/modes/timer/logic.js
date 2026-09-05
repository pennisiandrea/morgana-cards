import { devLog } from '../../../utils.js';

const durationRange = (startMinutes, endMinutes, stepMinutes) => {
  const values = [];
  for (let minutes = startMinutes; minutes <= endMinutes; minutes += stepMinutes) {
    values.push(minutes * 60);
  }
  return values;
};

export const DEFAULT_TIMER_DURATIONS = [
  60,
  ...durationRange(2, 16, 2),
  ...durationRange(20, 60, 10),
  ...durationRange(90, 300, 30),
];

const clocks = new WeakMap();

export function parseTimerDuration(value) {
  if (typeof value === 'number') {
    return Number.isFinite(value) && value >= 0 ? Math.round(value) : undefined;
  }

  const text = String(value ?? '').trim();
  if (/^\d+$/.test(text)) return Number(text);

  const match = text.match(/^(?:(\d+)\s+days?,\s*)?(\d+):(\d{2}):(\d{2})$/i);
  if (!match) return undefined;
  const days = Number(match[1] ?? 0);
  const hours = Number(match[2]);
  const minutes = Number(match[3]);
  const seconds = Number(match[4]);
  if (minutes > 59 || seconds > 59) return undefined;
  return (days * 86400) + (hours * 3600) + (minutes * 60) + seconds;
}

export function formatTimerDuration(value) {
  const total = Math.max(0, Math.round(value));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatRemainingTime(value) {
  const total = Math.max(0, Math.ceil(value));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    : `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function validateTimerConfig(config) {
  if (config.mode !== 'timer') return;
  if (config.entity != null && (
    typeof config.entity !== 'string' || !config.entity.startsWith('timer.')
  )) {
    throw new Error('mo-control timer mode entity must belong to the timer domain.');
  }
  if (config.switch_entity != null && (
    typeof config.switch_entity !== 'string'
    || !['automation', 'input_boolean', 'switch'].includes(config.switch_entity.split('.')[0])
  )) {
    throw new Error('mo-control timer mode switch_entity must be an automation, input_boolean, or switch entity.');
  }
  if (config.timer_durations != null) {
    if (!Array.isArray(config.timer_durations) || config.timer_durations.length === 0) {
      throw new Error('mo-control timer_durations must be a non-empty array.');
    }
    if (config.timer_durations.some((duration) => (parseTimerDuration(duration) ?? 0) <= 0)) {
      throw new Error('mo-control timer_durations values must be positive seconds or HH:MM:SS durations.');
    }
  }
}

export function getTimerState(card) {
  return card.hass?.states?.[card.config?.entity];
}

export function getTimerDurations(card) {
  const configured = card.config?.timer_durations ?? DEFAULT_TIMER_DURATIONS;
  const seconds = configured
    .map(parseTimerDuration)
    .filter((value) => Number.isFinite(value) && value > 0);
  const current = parseTimerDuration(getTimerState(card)?.attributes?.duration);
  if (current > 0) seconds.push(current);
  return [...new Set(seconds)]
    .sort((first, second) => first - second)
    .map((value) => ({ seconds: value }));
}

export function getSelectedDuration(card, durations = getTimerDurations(card)) {
  const previewDuration = card.preview && typeof card._previewState?.duration === 'number'
    ? card._previewState.duration
    : undefined;
  const stateDuration = parseTimerDuration(getTimerState(card)?.attributes?.duration);
  const selected = previewDuration ?? stateDuration;
  return durations.some((duration) => duration.seconds === selected)
    ? selected
    : durations[0]?.seconds ?? 0;
}

export function getTimerSnapshot(card) {
  const state = getTimerState(card);
  const durations = getTimerDurations(card);
  const selectedDuration = getSelectedDuration(card, durations);
  const unavailable = !state || ['unknown', 'unavailable'].includes(state.state);
  if (unavailable && !card.preview) {
    return { state, durations, selectedDuration, remaining: 0, total: 0, progress: 0 };
  }

  let total = parseTimerDuration(state?.attributes?.duration) ?? selectedDuration;
  let remaining;
  if (card.preview && typeof card._previewState?.duration === 'number') {
    total = card._previewState.duration;
    remaining = total;
  } else if (state?.state === 'active') {
    const finishesAt = Date.parse(state.attributes?.finishes_at ?? '');
    remaining = Number.isFinite(finishesAt)
      ? Math.max(0, (finishesAt - Date.now()) / 1000)
      : parseTimerDuration(state.attributes?.remaining);
  } else if (state?.state === 'paused') {
    remaining = parseTimerDuration(state.attributes?.remaining);
  } else {
    remaining = total;
  }

  remaining = Math.max(0, remaining ?? 0);
  const progress = total > 0 ? Math.min(100, (remaining / total) * 100) : 0;
  return { state, durations, selectedDuration, remaining, total, progress };
}

export function getTimerSwitchIsOn(card) {
  if (card.preview && typeof card._previewState?.switchOn === 'boolean') {
    return card._previewState.switchOn;
  }
  return card.hass?.states?.[card.config?.switch_entity]?.state === 'on';
}

function updatePreviewState(card, patch) {
  const current = card._previewState && typeof card._previewState === 'object'
    ? card._previewState
    : {};
  card._previewState = { ...current, ...patch };
}

export async function activateTimer(card, event) {
  const action = event?.currentTarget?.dataset?.timerAction;
  if (action === 'duration') {
    const duration = Number(event.currentTarget.value);
    if (!Number.isFinite(duration) || duration <= 0) return;
    if (card.preview) {
      updatePreviewState(card, { duration });
      return;
    }
    if (!card.hass || !card.config?.entity) return;
    const entity = card.config.entity;
    const previousState = getTimerState(card)?.state;
    devLog('mo-timer', 'Set timer duration', entity, duration, previousState);
    await card.hass.callService('timer', 'start', {
      entity_id: entity,
      duration: formatTimerDuration(duration),
    });

    if (previousState === 'idle') {
      await card.hass.callService('timer', 'cancel', { entity_id: entity });
    } else if (previousState === 'paused') {
      await card.hass.callService('timer', 'pause', { entity_id: entity });
    }
    return;
  }

  if (action !== 'switch') return;
  if (card.preview) {
    updatePreviewState(card, { switchOn: !getTimerSwitchIsOn(card) });
    return;
  }
  if (!card.hass || !card.config?.switch_entity) return;
  devLog('mo-timer', 'Toggle', card.config.switch_entity);
  card.hass.callService('homeassistant', 'toggle', {
    entity_id: card.config.switch_entity,
  });
}

export function shouldTimerUpdate(card, oldHass) {
  const timerEntity = card.config?.entity;
  const switchEntity = card.config?.switch_entity;
  return Boolean(
    (timerEntity && oldHass.states[timerEntity] !== card.hass.states[timerEntity])
    || (switchEntity && oldHass.states[switchEntity] !== card.hass.states[switchEntity])
  );
}

export function handleTimerStateChange(card, oldHass) {
  if (card.preview || !oldHass || !card.hass) return;

  const switchEntity = card.config?.switch_entity;
  const timerEntity = card.config?.entity;
  if (!switchEntity || !timerEntity) return;

  const previousSwitchState = oldHass.states[switchEntity]?.state;
  const currentSwitchState = card.hass.states[switchEntity]?.state;
  if (previousSwitchState !== 'on' || currentSwitchState !== 'off') return;
  if (card.hass.states[timerEntity]?.state !== 'active') return;

  devLog('mo-timer', 'Reset active timer after switch turned off', timerEntity);
  card.hass.callService('timer', 'cancel', { entity_id: timerEntity });
}

export function ensureTimerClock(card) {
  if (clocks.has(card)) return;
  const interval = window.setInterval(() => {
    if (!card.isConnected || card.config?.mode !== 'timer') {
      window.clearInterval(interval);
      clocks.delete(card);
      return;
    }
    if (getTimerState(card)?.state === 'active') card.requestUpdate();
  }, 1000);
  clocks.set(card, interval);
}
