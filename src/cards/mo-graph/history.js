function numericValue(state) {
  if (state == null || state === '' || state === 'unknown' || state === 'unavailable') return null;
  const normalized = typeof state === 'string' ? state.trim().toLowerCase() : state;
  if (normalized === true || normalized === 'true' || normalized === 'on') return 1;
  if (normalized === false || normalized === 'false' || normalized === 'off') return 0;
  const value = Number(state);
  return Number.isFinite(value) ? value : null;
}

export function isBooleanState(state) {
  const normalized = typeof state === 'string' ? state.trim().toLowerCase() : state;
  return normalized === true || normalized === false
    || normalized === 'on' || normalized === 'off'
    || normalized === 'true' || normalized === 'false';
}

const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

export const STATISTICS_PERIODS = [
  { period: '5minute', milliseconds: 5 * MINUTE_MS },
  { period: 'hour', milliseconds: HOUR_MS },
  { period: 'day', milliseconds: DAY_MS },
  { period: 'week', milliseconds: 7 * DAY_MS },
  { period: 'month', milliseconds: 30 * DAY_MS },
  { period: 'year', milliseconds: 365 * DAY_MS },
];

export function chooseStatisticsPeriod(targetResolutionMs) {
  if (!Number.isFinite(targetResolutionMs) || targetResolutionMs < STATISTICS_PERIODS[0].milliseconds) {
    return undefined;
  }
  return STATISTICS_PERIODS.reduce((best, candidate) => (
    Math.abs(Math.log(candidate.milliseconds / targetResolutionMs))
      < Math.abs(Math.log(best.milliseconds / targetResolutionMs))
      ? candidate
      : best
  ));
}

export function decimateMinMax(points, resolutionMs) {
  const numericPoints = points.filter((point) => Number.isFinite(point.time) && Number.isFinite(point.value));
  if (!Number.isFinite(resolutionMs) || resolutionMs <= 0 || numericPoints.length < 3) return numericPoints;

  const decimated = [];
  let bucketKey;
  let bucket = [];
  const flush = () => {
    if (!bucket.length) return;
    let minimumIndex = 0;
    let maximumIndex = 0;
    for (let index = 1; index < bucket.length; index += 1) {
      if (bucket[index].value < bucket[minimumIndex].value) minimumIndex = index;
      if (bucket[index].value > bucket[maximumIndex].value) maximumIndex = index;
    }
    [...new Set([0, minimumIndex, maximumIndex, bucket.length - 1])]
      .sort((left, right) => left - right)
      .forEach((index) => decimated.push(bucket[index]));
  };

  for (const point of numericPoints) {
    const key = Math.floor(point.time / resolutionMs);
    if (bucket.length && key !== bucketKey) {
      flush();
      bucket = [];
    }
    bucketKey = key;
    bucket.push(point);
  }
  flush();
  return decimated;
}

export function decimateRanges(ranges, resolutionMs) {
  if (!Number.isFinite(resolutionMs) || resolutionMs <= 0 || ranges.length < 2) return ranges;
  const decimated = [];
  let current;
  for (const range of ranges) {
    if (!Number.isFinite(range.time) || !Number.isFinite(range.min) || !Number.isFinite(range.max)) continue;
    const key = Math.floor(range.time / resolutionMs);
    if (!current || current.key !== key) {
      if (current) decimated.push({ time: current.time, min: current.min, max: current.max });
      current = { key, time: range.time, min: range.min, max: range.max };
      continue;
    }
    current.time = range.time;
    current.min = Math.min(current.min, range.min);
    current.max = Math.max(current.max, range.max);
  }
  if (current) decimated.push({ time: current.time, min: current.min, max: current.max });
  return decimated;
}

export function statePoint(state) {
  const time = Date.parse(state?.last_updated ?? state?.last_changed ?? '');
  return Number.isFinite(time)
    ? { time, value: numericValue(state?.state), isBoolean: isBooleanState(state?.state) }
    : undefined;
}

function normalizeCompactHistory(history, entityIds) {
  return Object.fromEntries(entityIds.map((entityId) => {
    const states = Array.isArray(history?.[entityId]) ? history[entityId] : [];
    return [entityId, states.map((state) => ({
      time: Number(state.lu ?? state.lc) * 1000,
      value: numericValue(state.s),
      isBoolean: isBooleanState(state.s),
    })).filter((point) => Number.isFinite(point.time))];
  }));
}

export async function fetchGraphHistory(hass, entityIds, startTime, endTime) {
  const history = await hass.callWS({
    type: 'history/history_during_period',
    start_time: new Date(startTime).toISOString(),
    end_time: new Date(endTime).toISOString(),
    entity_ids: entityIds,
    include_start_time_state: true,
    significant_changes_only: false,
    minimal_response: true,
    no_attributes: true,
  });
  return normalizeCompactHistory(history, entityIds);
}

async function fetchStatisticsMetadata(hass, entityIds) {
  const metadata = await hass.callWS({
    type: 'recorder/get_statistics_metadata',
    statistic_ids: entityIds,
  });
  return Array.isArray(metadata) ? metadata : [];
}

async function fetchGraphStatistics(hass, entityIds, startTime, endTime, period) {
  const statistics = await hass.callWS({
    type: 'recorder/statistics_during_period',
    start_time: new Date(startTime).toISOString(),
    end_time: new Date(endTime).toISOString(),
    statistic_ids: entityIds,
    period,
    types: ['mean', 'min', 'max', 'state'],
  });
  const history = {};
  const ranges = {};
  for (const entityId of entityIds) {
    const rows = Array.isArray(statistics?.[entityId]) ? statistics[entityId] : [];
    history[entityId] = rows.map((row) => {
      const value = numericValue(row.mean ?? row.state);
      const time = Number(row.end ?? row.start);
      return Number.isFinite(time) && value != null ? { time, value } : undefined;
    }).filter(Boolean);
    ranges[entityId] = rows.map((row) => {
      const time = Number(row.end ?? row.start);
      const minimum = numericValue(row.min);
      const maximum = numericValue(row.max);
      return Number.isFinite(time) && minimum != null && maximum != null
        ? { time, min: minimum, max: maximum }
        : undefined;
    }).filter(Boolean);
  }
  return { history, ranges };
}

function supportsGraphStatistics(metadata) {
  const meanType = Number(metadata?.mean_type ?? (metadata?.has_mean ? 1 : 0));
  return meanType !== 0 || metadata?.has_sum === true;
}

export async function fetchOptimizedGraphHistory(hass, entityIds, startTime, endTime, statisticsPeriod, rawEntityIds = []) {
  if (!statisticsPeriod) {
    return {
      history: await fetchGraphHistory(hass, entityIds, startTime, endTime),
      ranges: {},
      statisticsIds: [],
    };
  }

  let metadata;
  try {
    metadata = await fetchStatisticsMetadata(hass, entityIds);
  } catch (_error) {
    return {
      history: await fetchGraphHistory(hass, entityIds, startTime, endTime),
      ranges: {},
      statisticsIds: [],
    };
  }

  const metadataById = new Map(metadata.map((entry) => [entry.statistic_id, entry]));
  const rawEntityIdSet = new Set(rawEntityIds);
  const statisticIds = entityIds.filter((entityId) => (
    !rawEntityIdSet.has(entityId) && supportsGraphStatistics(metadataById.get(entityId))
  ));
  const rawIds = entityIds.filter((entityId) => !statisticIds.includes(entityId));
  let statistics = { history: {}, ranges: {} };
  let rawHistory = {};

  try {
    [statistics, rawHistory] = await Promise.all([
      statisticIds.length
        ? fetchGraphStatistics(hass, statisticIds, startTime, endTime, statisticsPeriod)
        : statistics,
      rawIds.length ? fetchGraphHistory(hass, rawIds, startTime, endTime) : rawHistory,
    ]);
  } catch (_error) {
    return {
      history: await fetchGraphHistory(hass, entityIds, startTime, endTime),
      ranges: {},
      statisticsIds: [],
    };
  }

  const missingStatisticIds = statisticIds.filter((entityId) => !statistics.history[entityId]?.length);
  if (missingStatisticIds.length) {
    const fallback = await fetchGraphHistory(hass, missingStatisticIds, startTime, endTime);
    rawHistory = { ...rawHistory, ...fallback };
  }

  return {
    history: Object.fromEntries(entityIds.map((entityId) => [
      entityId,
      statistics.history[entityId]?.length ? statistics.history[entityId] : rawHistory[entityId] ?? [],
    ])),
    ranges: statistics.ranges,
    statisticsIds: statisticIds.filter((entityId) => statistics.history[entityId]?.length),
  };
}

export function mergeCurrentState(points, state, startTime, endTime) {
  const current = statePoint(state);
  if (!current || current.time < startTime || current.time > endTime) {
    return points;
  }

  const merged = [...points];
  const existing = merged.findIndex((point) => point.time === current.time);
  if (existing >= 0) merged[existing] = current;
  else merged.push(current);
  merged.sort((left, right) => left.time - right.time);
  return merged;
}
