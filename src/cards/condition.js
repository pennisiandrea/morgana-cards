const LOGIC_KEYS = ['all', 'any', 'not'];

export function validateCondition(expression, path = 'condition') {
  if (typeof expression === 'boolean') return;
  if (!expression || typeof expression !== 'object' || Array.isArray(expression)) {
    throw new Error(`${path} must be a boolean or a condition object.`);
  }
  const logicKeys = LOGIC_KEYS.filter((key) => key in expression);
  if ('entity' in expression) {
    if (logicKeys.length > 0 || typeof expression.entity !== 'string' || !('state' in expression)) {
      throw new Error(`${path} must contain only a valid entity and state condition.`);
    }
    return;
  }
  if (logicKeys.length !== 1) {
    throw new Error(`${path} must contain exactly one of: all, any, or not.`);
  }
  const [operator] = logicKeys;
  const value = expression[operator];
  if (operator === 'not') {
    validateCondition(value, `${path}.not`);
    return;
  }
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`${path}.${operator} must be a non-empty list.`);
  }
  value.forEach((condition, index) => validateCondition(condition, `${path}.${operator}[${index}]`));
}

export function evaluateCondition(expression, hass) {
  if (typeof expression === 'boolean') return expression;
  if (!expression) return false;
  if ('entity' in expression) {
    const actualState = hass?.states?.[expression.entity]?.state;
    const expectedStates = Array.isArray(expression.state)
      ? expression.state.map(String)
      : [String(expression.state)];
    return actualState != null && expectedStates.includes(actualState);
  }
  if ('all' in expression) return expression.all.every((condition) => evaluateCondition(condition, hass));
  if ('any' in expression) return expression.any.some((condition) => evaluateCondition(condition, hass));
  return !evaluateCondition(expression.not, hass);
}

export function getConditionEntities(expression, entities = new Set()) {
  if (!expression || typeof expression !== 'object') return entities;
  if ('entity' in expression) {
    entities.add(expression.entity);
    return entities;
  }
  for (const operator of LOGIC_KEYS) {
    if (!(operator in expression)) continue;
    const conditions = Array.isArray(expression[operator])
      ? expression[operator]
      : [expression[operator]];
    for (const condition of conditions) getConditionEntities(condition, entities);
  }
  return entities;
}

export function shouldConditionUpdate(expression, hass, oldHass) {
  return [...getConditionEntities(expression)].some(
    (entity) => oldHass.states[entity] !== hass.states[entity]
  );
}
