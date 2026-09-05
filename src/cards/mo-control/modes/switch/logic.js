import { devLog } from '../../../utils.js';


export function getIsOn(card) {

  if (card.preview) {

    if (card._previewState !== undefined) {
      return card._previewState;
    }

    if (!card.config?.entity) {
      return false;
    }
  }

  return getEntityIsOn(card);
}

export function getEntityIsOn(card) {
  const state =
    card.hass?.states?.[card.config?.entity];

  return state?.state === 'on';
}

export function toggle(card) {

  if (card.preview) {
    card._previewState = !getIsOn(card);
    return;
  }

  if (!card.hass || !card.config?.entity) {
    return;
  }

  devLog(
    'mo-switch',
    'Toggle',
    card.config.entity
  );

  card.hass.callService(
    'homeassistant',
    'toggle',
    {
      entity_id: card.config.entity,
    }
  );
}