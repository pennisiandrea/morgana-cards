import { css } from 'lit';

export const timerStyle = css`
  ha-card.mode-timer {
    display: block;
  }

  .mode-timer .control-container,
  .mode-timer .control-visual {
    width: 100%;
    height: 100%;
  }

  .timer-control {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    gap: var(--mo-timer-control-gap, var(--mo-control-element-gap, 8px));
  }

  .timer-status {
    display: grid;
    align-content: center;
    box-sizing: border-box;
    min-width: 0;
    gap: var(--mo-timer-status-gap, 4px);
  }

  .timer-heading {
    display: flex;
    align-items: center;
    min-width: 0;
    gap: var(--mo-timer-heading-gap, 8px);
  }

  .timer-icon {
    flex: 0 0 auto;
    width: var(--mo-timer-icon-size, var(--mo-control-text-icon-size, 25px));
    height: var(--mo-timer-icon-size, var(--mo-control-text-icon-size, 25px));
    color: var(--mo-timer-text-color, var(--primary-text-color));
    --mdc-icon-size: var(--mo-timer-icon-size, var(--mo-control-text-icon-size, 25px));
  }

  .timer-name,
  .timer-remaining {
    min-width: 0;
    color: var(--mo-timer-text-color, var(--primary-text-color));
    font-family: var(--ha-font-family-body);
    font-size: var(--mo-timer-font-size, var(--ha-font-size-xl));
    line-height: var(--ha-line-height-condensed);
    white-space: nowrap;
  }

  .timer-name {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .timer-remaining {
    flex: 0 0 auto;
    margin-left: auto;
    color: var(--mo-timer-remaining-color, var(--secondary-text-color));
  }

  .timer-progress {
    position: relative;
    box-sizing: border-box;
    width: 100%;
    height: var(--mo-timer-progress-height, 8px);
    overflow: hidden;
    background: var(--mo-timer-progress-background, #65656540);
    border-radius: var(--mo-timer-progress-radius, 999px);
  }

  .timer-progress-value {
    position: absolute;
    inset: 0 auto 0 0;
    display: block;
    max-width: 100%;
    background: var(--mo-timer-progress-color, var(--mo-timer-text-color, var(--primary-text-color)));
    border-radius: inherit;
    transition: width var(--mo-timer-progress-transition-time, 250ms) linear;
  }

  .timer-progress.switch-off .timer-progress-value {
    background: var(--mo-timer-progress-off-color, var(--mo-switch-thumb-off-color, #9e9e9e));
  }

  .mode-timer .control-container.disabled .control-visual > .timer-control {
    opacity: 1;
  }

  .mode-timer .control-container.disabled .timer-duration-select,
  .mode-timer .control-container.disabled .timer-switch {
    opacity: var(--mo-control-disabled-opacity, 0.4);
  }
`;
