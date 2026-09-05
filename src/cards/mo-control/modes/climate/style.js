import { css } from 'lit';

export const climateStyle = css`
  .climate-control {
    display: grid;
    grid-template-columns: minmax(0, auto) auto minmax(0, auto);
    align-items: center;
    box-sizing: border-box;
    width: var(--mo-climate-width, 280px);
    max-width: 100%;
    gap: var(--mo-climate-gap, 18px);
    color: var(--primary-text-color);
    font-family: var(--ha-font-family-body);
  }

  .climate-current,
  .climate-target {
    min-width: 0;
  }

  .climate-target.hidden {
    visibility: hidden;
    pointer-events: none;
  }

  .climate-state-icon {
    width: var(--mo-climate-state-icon-size, 24px);
    height: var(--mo-climate-state-icon-size, 24px);
    color: var(--mo-climate-state-icon-color, var(--state-climate-active-color, var(--primary-color)));
    --mdc-icon-size: var(--mo-climate-state-icon-size, 24px);
  }

  .climate-state-icon.state-off,
  .climate-state-icon.state-idle,
  .climate-state-icon.state-unavailable {
    color: var(--mo-climate-state-icon-idle-color, var(--secondary-text-color));
  }

  .climate-current-value {
    color: var(--secondary-text-color);
    font-size: var(--mo-climate-current-size, 18px);
    font-weight: 400;
    white-space: nowrap;
  }

  .climate-target-value {
    min-width: 3.6em;
    color: var(--mo-climate-target-color, var(--primary-text-color));
    font-size: var(--mo-climate-target-size, 20px);
    font-weight: 600;
    text-align: center;
    white-space: nowrap;
  }

  .climate-setpoint-control {
    display: flex;
    align-items: center;
    min-width: 0;
  }

  .climate-adjust {
    display: inline-grid;
    flex: 0 0 auto;
    place-items: center;
    box-sizing: border-box;
    width: var(--mo-climate-button-size, 34px);
    height: var(--mo-climate-button-size, 34px);
    padding: 0;
    color: var(--mo-climate-button-color, var(--primary-text-color));
    background: var(--mo-climate-button-background, rgba(127, 127, 127, 0.16));
    border: var(--mo-climate-button-border, none);
    border-radius: var(--mo-climate-button-radius, 8px);
    font: inherit;
    font-size: var(--mo-climate-button-font-size, 22px);
    line-height: 1;
    cursor: pointer;
  }

  .climate-adjust:active:not(:disabled) { transform: scale(0.94); }
  .climate-adjust:disabled { cursor: default; }
`;
