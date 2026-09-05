import {
  evaluateCondition,
  shouldConditionUpdate,
  validateCondition,
} from './condition.js';

export function validateInvisibility(invisibility) {
  if (invisibility == null) return;
  if (!invisibility || typeof invisibility !== 'object' || Array.isArray(invisibility)) {
    throw new Error('invisibility must be an object.');
  }
  if (!('condition' in invisibility)) {
    throw new Error('invisibility.condition is required.');
  }
  if ('freespace' in invisibility && typeof invisibility.freespace !== 'boolean') {
    throw new Error('invisibility.freespace must be a boolean.');
  }
  validateCondition(invisibility.condition, 'invisibility.condition');
}

export function evaluateInvisibility(invisibility, hass) {
  return evaluateCondition(invisibility?.condition, hass);
}

export function shouldInvisibilityUpdate(invisibility, hass, oldHass) {
  return shouldConditionUpdate(invisibility?.condition, hass, oldHass);
}
