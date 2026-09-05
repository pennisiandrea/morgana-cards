import { devLog } from '../../../utils.js';

export function pressIcon(card) {
  if (card.preview || !card.config?.tap_action) return;

  devLog('mo-icon', 'Press', card.config.tap_action);

  const actionEvent = new Event('hass-action', {
    bubbles: true,
    composed: true,
  });
  actionEvent.detail = {
    config: {
      entity: card.config?.entity,
      tap_action: card.config.tap_action,
    },
    action: 'tap',
  };
  card.dispatchEvent(actionEvent);
}
