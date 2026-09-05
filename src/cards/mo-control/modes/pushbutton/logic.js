import { devLog } from '../../../utils.js';


const FEEDBACK_DURATION = 1500;

const feedbackTimers =
  new WeakMap();

function startFeedback(button) {

  if (!button) {
    return;
  }

  button.classList.add('feedback');

  const oldTimer =
    feedbackTimers.get(button);

  if (oldTimer) {
    clearTimeout(oldTimer);
  }

  const timer = setTimeout(() => {

    button.classList.remove('feedback');

    feedbackTimers.delete(button);

  }, FEEDBACK_DURATION);

  feedbackTimers.set(
    button,
    timer
  );
}


export function press(card, event) {

  const button =
    event?.currentTarget;

  startFeedback(button);


  // In preview mostriamo il feedback
  // ma non eseguiamo azioni reali.
  if (card.preview) {

    devLog(
      'mo-pushbutton',
      'Preview press'
    );

    return;
  }


  const tapAction =
    card.config?.tap_action;

  if (!tapAction) {
    return;
  }


  devLog(
    'mo-pushbutton',
    'Press',
    tapAction
  );


  const actionEvent =
    new Event(
      'hass-action',
      {
        bubbles: true,
        composed: true,
      }
    );


  actionEvent.detail = {
    config: {
      entity:
        card.config?.entity,

      tap_action:
        tapAction,
    },

    action: 'tap',
  };


  card.dispatchEvent(
    actionEvent
  );
}