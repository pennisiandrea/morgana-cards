import { renderSwitch } from './switch/template.js';
import { toggle as toggleSwitch } from './switch/logic.js';
import { switchStyle } from './switch/style.js';

import { renderPushbutton } from './pushbutton/template.js';
import { press as pressPushbutton } from './pushbutton/logic.js';
import { pushbuttonStyle } from './pushbutton/style.js';

import { renderClimate } from './climate/template.js';
import { adjustTemperature, validateClimateConfig } from './climate/logic.js';
import { climateStyle } from './climate/style.js';

import { renderSelect } from './select/template.js';
import { selectOption } from './select/logic.js';
import { selectStyle } from './select/style.js';

import { renderIcon } from './icon/template.js';
import { pressIcon } from './icon/logic.js';
import { iconStyle } from './icon/style.js';

import { renderTimer } from './timer/template.js';
import {
  activateTimer,
  handleTimerStateChange,
  shouldTimerUpdate,
  validateTimerConfig,
} from './timer/logic.js';
import { timerStyle } from './timer/style.js';

export const modeStyles = [
  switchStyle,
  pushbuttonStyle,
  climateStyle,
  selectStyle,
  iconStyle,
  timerStyle,
];

export function validateModeConfig(config) {
  validateClimateConfig(config);
  validateTimerConfig(config);
}


export function renderControl(card) {

  switch (card.config.mode) {

    case 'timer':
      return renderTimer(card);

    case 'icon':
      return renderIcon(card);

    case 'select':
      return renderSelect(card);

    case 'climate':
      return renderClimate(card);

    case 'pushbutton':
      return renderPushbutton(card);

    case 'switch':
    default:
      return renderSwitch(card);
  }
}


export function activateControl(card,event) {

  switch (card.config.mode) {

    case 'timer':
      activateTimer(card, event);
      break;

    case 'icon':
      pressIcon(card);
      break;

    case 'select':
      selectOption(card,event);
      break;

    case 'climate':
      adjustTemperature(card,event);
      break;

    case 'pushbutton':
      pressPushbutton(card,event);
      break;

    case 'switch':
    default:
      toggleSwitch(card);
      break;
  }
}

export function handleModeStateChange(card, oldHass) {
  if (card.config?.mode === 'timer') {
    handleTimerStateChange(card, oldHass);
  }
}


export function shouldModeUpdate(card, oldHass) {

  switch (card.config.mode) {

    case 'timer':
      return shouldTimerUpdate(card, oldHass);

    case 'icon':
      return false;

    case 'select': {
      const entity = card.config.entity;
      if (!entity) return false;
      return oldHass.states[entity] !== card.hass.states[entity];
    }

    case 'climate': {
      const entity = card.config.entity;
      if (!entity) return false;
      return oldHass.states[entity] !== card.hass.states[entity];
    }

    case 'pushbutton':
      return false;

    case 'switch':
    default: {

      const entity =
        card.config.entity;

      if (!entity) {
        return false;
      }

      return (
        oldHass.states[entity] !==
        card.hass.states[entity]
      );
    }
  }
}
