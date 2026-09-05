export const GRAPH_COLORS = [
  '#FFC107',
  '#03A9F4',
  '#4CAF50',
  '#E91E63',
  '#9C27B0',
  '#FF5722',
  '#00BCD4',
  '#8BC34A',
];

export const MIN_WINDOW_MS = 15 * 60 * 1000;
export const MAX_WINDOW_MS = 365 * 24 * 60 * 60 * 1000;
export const DEFAULT_WINDOW = '24h';

const WINDOW_UNITS = {
  m: 60 * 1000,
  h: 60 * 60 * 1000,
  d: 24 * 60 * 60 * 1000,
  w: 7 * 24 * 60 * 60 * 1000,
};

export function parseTimeWindow(value) {
  const normalized = value == null ? DEFAULT_WINDOW : String(value).trim().toLowerCase();
  const match = normalized.match(/^(\d+(?:\.\d+)?)\s*([mhdw])$/);
  if (!match) {
    throw new Error('mo-graph time_window must use a value such as 30m, 24h, 7d, or 2w.');
  }
  const milliseconds = Number(match[1]) * WINDOW_UNITS[match[2]];
  if (!Number.isFinite(milliseconds) || milliseconds < MIN_WINDOW_MS || milliseconds > MAX_WINDOW_MS) {
    throw new Error('mo-graph time_window must be between 15m and 365d.');
  }
  return { value: normalized.replace(/\s+/g, ''), milliseconds };
}

function normalizeAxis(axis, property, requireName = true) {
  if (!axis || typeof axis !== 'object') {
    throw new Error(`mo-graph requires ${property} with ${requireName ? 'name, ' : ''}min, and max.`);
  }
  const name = typeof axis.name === 'string' ? axis.name.trim() : '';
  const unit = typeof axis.unit === 'string' ? axis.unit.trim() : '';
  const min = Number(axis.min);
  const max = Number(axis.max);
  if (requireName && !name) throw new Error(`mo-graph ${property}.name is required.`);
  if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) {
    throw new Error(`mo-graph ${property} requires finite min and max values, with max greater than min.`);
  }
  return { ...(name ? { name } : {}), ...(unit ? { unit } : {}), min, max };
}

function defaultEntityName(entityId) {
  return entityId
    .split('.')[1]
    ?.replace(/_/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase()) || entityId;
}

export function normalizeGraphConfig(config) {
  if (!config || !Array.isArray(config.entities) || config.entities.length === 0) {
    throw new Error('mo-graph requires a non-empty entities array.');
  }
  if ('optimize_data' in config && typeof config.optimize_data !== 'boolean') {
    throw new Error('mo-graph optimize_data must be true or false.');
  }

  const leftAxis = normalizeAxis(config.left_axis, 'left_axis');
  const rightAxis = config.right_axis == null ? undefined : normalizeAxis(config.right_axis, 'right_axis');
  const hiddenAxis = config.hidden_axis == null
    ? { min: 0, max: 1 }
    : normalizeAxis(config.hidden_axis, 'hidden_axis', false);
  const timeWindow = parseTimeWindow(config.time_window);
  const seen = new Set();
  const entities = config.entities.map((entry, index) => {
    const entity = typeof entry?.entity === 'string' ? entry.entity.trim() : '';
    const axis = entry?.axis ?? 'left';
    const name = typeof entry?.name === 'string' && entry.name.trim()
      ? entry.name.trim()
      : defaultEntityName(entity);
    const color = typeof entry?.color === 'string' && entry.color.trim()
      ? entry.color.trim()
      : GRAPH_COLORS[index % GRAPH_COLORS.length];
    const lineWidth = entry?.line_width == null ? 2 : Number(entry.line_width);
    const lineStyle = entry?.line_style ?? 'solid';
    const fill = entry?.fill ?? false;

    if (!entity || !entity.includes('.')) {
      throw new Error(`mo-graph entity ${index + 1} requires a valid entity ID.`);
    }
    if (seen.has(entity)) throw new Error(`mo-graph entity ${entity} is configured more than once.`);
    if (!['left', 'right', 'hidden'].includes(axis)) {
      throw new Error(`mo-graph entity ${entity} axis must be left, right, or hidden.`);
    }
    if (axis === 'right' && !rightAxis) {
      throw new Error(`mo-graph entity ${entity} uses the right axis, but right_axis is not configured.`);
    }
    if (!Number.isFinite(lineWidth) || lineWidth <= 0) {
      throw new Error(`mo-graph entity ${entity} line_width must be greater than zero.`);
    }
    if (!['solid', 'dashed'].includes(lineStyle)) {
      throw new Error(`mo-graph entity ${entity} line_style must be solid or dashed.`);
    }
    if (typeof fill !== 'boolean') {
      throw new Error(`mo-graph entity ${entity} fill must be true or false.`);
    }
    seen.add(entity);
    return {
      entity,
      name,
      axis,
      color,
      line_width: lineWidth,
      line_style: lineStyle,
      fill,
    };
  });

  return {
    ...config,
    time_window: timeWindow.value,
    timeWindowMs: timeWindow.milliseconds,
    optimize_data: config.optimize_data ?? false,
    left_axis: leftAxis,
    ...(rightAxis ? { right_axis: rightAxis } : {}),
    hidden_axis: hiddenAxis,
    entities,
  };
}

export function formatWindow(milliseconds) {
  const units = [
    ['w', WINDOW_UNITS.w],
    ['d', WINDOW_UNITS.d],
    ['h', WINDOW_UNITS.h],
    ['m', WINDOW_UNITS.m],
  ];
  const [suffix, divisor] = units.find(([, unit]) => milliseconds >= unit) ?? units.at(-1);
  const value = milliseconds / divisor;
  return `${Number.isInteger(value) ? value : value.toFixed(1)}${suffix}`;
}
