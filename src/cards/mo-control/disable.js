import {
  evaluateCondition,
  shouldConditionUpdate,
  validateCondition,
} from '../condition.js';

export function validateDisable(disable) {
  if (disable == null) return;
  if (!disable || typeof disable !== 'object' || Array.isArray(disable)) {
    throw new Error('disable must be an object.');
  }
  if (!('condition' in disable)) {
    throw new Error('disable.condition is required.');
  }
  if ('showicon' in disable && typeof disable.showicon !== 'boolean') {
    throw new Error('disable.showicon must be a boolean.');
  }
  validateCondition(disable.condition, 'disable.condition');
}

export function evaluateDisable(disable, hass) {
  return evaluateCondition(disable?.condition, hass);
}

export function shouldDisableUpdate(disable, hass, oldHass) {
  return shouldConditionUpdate(disable?.condition, hass, oldHass);
}
