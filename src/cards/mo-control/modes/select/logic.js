import { devLog } from '../../../utils.js';

export function getSelectState(card) {
  return card.hass?.states?.[card.config?.entity];
}

export function getSelectedOption(card) {
  if (card.preview && typeof card._previewState === 'string') return card._previewState;
  return getSelectState(card)?.state ?? '';
}

export function selectOption(card, event) {
  const option = event?.currentTarget?.value;
  if (typeof option !== 'string') return;

  if (card.preview) {
    card._previewState = option;
    return;
  }

  const entity = card.config?.entity;
  if (!card.hass || !entity) return;

  const domain = entity.split('.')[0];
  if (!['input_select', 'select'].includes(domain)) return;

  devLog('mo-select', 'Select option', entity, option);
  card.hass.callService(domain, 'select_option', { entity_id: entity, option });
}
