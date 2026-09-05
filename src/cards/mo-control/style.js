import { css, unsafeCSS } from 'lit';


export const DEFAULTS = {
  verticalPadding: '2px',
  elementGap: '8px',
};


export const cardStyle = css`

  :host {
    display: flex;
    align-items: center;
    min-width: 0;
    height: 100%;
  }

  :host([invisible]) {
    visibility: hidden;
  }

  :host([invisible-freespace]) {
    display: none;
  }


  ha-card {
    box-sizing: border-box;

    width: 100%;
    height: 90%;

    padding-block:
      var(
        --mo-control-vertical-padding,
        ${unsafeCSS(DEFAULTS.verticalPadding)}
      );

    background: transparent;
    border: none;
    box-shadow: none;
  }


  /* NO TEXT */

  ha-card.no-text {
    display: flex;
    align-items: center;
    justify-content: flex-start;
  }

  .no-text .control-container {
    height: 100%;
  }


  /* TEXT ROW */

  ha-card.text-row {
    display: grid;

    grid-template-columns:
      minmax(0, 1fr)
      auto;

    align-items: center;

    column-gap:
      var(
        --mo-control-element-gap,
        ${unsafeCSS(DEFAULTS.elementGap)}
      );
  }

  .text-row .text-container {
    justify-self: start;
  }

  .text-row .control-container {
    height: 100%;
    justify-self: end;
  }


  /* TEXT COLUMN */

  ha-card.text-column {
    display: grid;

    grid-template-rows:
      auto
      minmax(0, 1fr);

    justify-items: center;
    align-items: center;

    row-gap:
      var(
        --mo-control-element-gap,
        ${unsafeCSS(DEFAULTS.elementGap)}
      );
  }

  .text-column .text-container {
    justify-self: center;
  }

  .text-column .control-container {
    height: 100%;
    justify-self: center;
  }


  /* TEXT */

  .text-container {
    display: flex;
    align-items: center;

    min-width: 0;

    gap:
      var(
        --mo-control-element-gap,
        ${unsafeCSS(DEFAULTS.elementGap)}
      );
  }

  .text {
    min-width: 0;

    color: var(--primary-text-color);

    font-family: var(--ha-font-family-body);
    font-size: var(--ha-font-size-xl);
    line-height: var(--ha-line-height-condensed);

    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }


  .text-icon {
    flex: 0 0 auto;

    width: var(--mo-control-text-icon-size, 25px);
    height: var(--mo-control-text-icon-size, 25px);

    color: var(--primary-text-color);
    --mdc-icon-size: var(--mo-control-text-icon-size, 25px);
  }


  /* CONTROL */

  .control-container {
    display: flex;
    align-items: center;
    justify-content: center;

    min-width: 0;
  }

  .control-container.disabled {
    pointer-events: none;
  }

  .control-visual {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    max-width: 100%;
  }

  .dynamic-size .control-visual {
    height: 100%;
  }

  .control-container.disabled .control-visual > :not(.disabled-indicator) {
    opacity: var(--mo-control-disabled-opacity, 0.4);
  }

  .disabled-indicator {
    position: absolute;
    z-index: 1;
    top: 0;
    right: 0;

    color: var(--mo-control-disabled-icon-color, #000000);
    --mdc-icon-size: var(--mo-control-disabled-icon-size, 18px);
  }

`;
