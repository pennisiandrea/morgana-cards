import { css } from 'lit';

export const graphStyle = css`
  :host {
    display: block;
    width: 100%;
    height: 100%;
  }

  ha-card {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    padding: var(--mo-graph-padding, 0px);
    color: var(--mo-graph-color, #9e9e9e);
    background: var(--mo-graph-background, transparent);
    border: var(--mo-graph-border, none);
    border-radius: var(--mo-graph-border-radius, 0px);
    box-shadow: var(--mo-graph-box-shadow, none);
    font-family: var(--mo-graph-font-family, var(--ha-font-family-body));
    font-size: var(--mo-graph-font-size, 20px);
  }

  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex: 0 0 auto;
    flex-wrap: wrap;
    gap: 8px 16px;
    padding: var(--mo-graph-topbar-padding, 4px 6px);
  }

  .legend, .toolbar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
  }

  .legend { gap: var(--mo-graph-legend-gap, 8px 18px); }
  .toolbar { gap: var(--mo-graph-toolbar-gap, 4px); }

  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    white-space: nowrap;
  }

  .legend-line { width: 32px; height: 10px; flex: 0 0 auto; overflow: visible; }

  .control {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: var(--mo-graph-control-size, 42px);
    height: var(--mo-graph-control-size, 42px);
    padding: 0;
    color: inherit;
    background: transparent;
    border: 1px solid var(--mo-graph-control-border-color, currentColor);
    border-radius: var(--mo-graph-control-border-radius, 6px);
    cursor: pointer;
  }

  .control:hover, .control:focus-visible { color: var(--primary-color); }
  .control.active {
    color: var(--primary-color);
    background: var(--mo-graph-control-active-background, rgba(127, 127, 127, .16));
    border-color: currentColor;
  }
  .control:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }
  .control:disabled { opacity: .35; cursor: default; }
  .control ha-icon { --mdc-icon-size: var(--mo-graph-control-icon-size, 25px); }

  .window-label {
    min-width: 38px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }

  .graph-stage {
    position: relative;
    flex: 1 1 var(--mo-graph-height, 280px);
    width: 100%;
    min-width: 0;
    min-height: 0;
    touch-action: none;
    user-select: none;
  }

  svg { display: block; width: 100%; height: 100%; overflow: hidden; }

  .grid-line {
    stroke: var(--mo-graph-grid-color, #9e9e9e);
    stroke-width: var(--mo-graph-grid-line-width, 1px);
    opacity: var(--mo-graph-grid-opacity, .35);
    vector-effect: non-scaling-stroke;
  }

  .axis-label, .axis-title, .time-label, .empty-label {
    fill: var(--mo-graph-color, #9e9e9e);
    font-family: inherit;
    font-size: var(--mo-graph-font-size, 20px);
  }

  .axis-title { font-size: var(--mo-graph-axis-title-font-size, 30px); }
  .plot-hit-area { fill: transparent; cursor: crosshair; }
  .series-line { fill: none; vector-effect: non-scaling-stroke; }
  .series-area, .legend-fill { opacity: var(--mo-graph-fill-opacity, .5); }
  .statistics-range {
    opacity: var(--mo-graph-statistics-range-opacity, .18);
    pointer-events: none;
  }

  .cursor-line {
    stroke: var(--mo-graph-cursor-color, var(--primary-text-color));
    stroke-width: var(--mo-graph-cursor-width, 1px);
    vector-effect: non-scaling-stroke;
  }

  .value-label {
    font-family: inherit;
    font-size: var(--mo-graph-value-font-size, 20px);
    font-weight: 600;
    paint-order: stroke;
    stroke: var(--mo-graph-label-halo-color, var(--card-background-color, #fff));
    stroke-width: var(--mo-graph-label-halo-width, 3px);
    stroke-linejoin: round;
  }

  .status {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    color: var(--mo-graph-color, #9e9e9e);
    background: var(--mo-graph-status-background, rgba(0, 0, 0, .08));
    text-align: center;
    pointer-events: none;
  }

  .status.error { color: var(--error-color); pointer-events: auto; }
  .retry { margin-left: 8px; }
`;
