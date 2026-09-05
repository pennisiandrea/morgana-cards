import { css } from 'lit';

export const textStyle = css`
  :host {
    display: block;
    height: 100%;
  }

  :host([invisible]) {
    visibility: hidden;
  }

  :host([invisible-freespace]) {
    display: none;
  }

  ha-card {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    overflow: var(--mo-text-overflow, hidden);
    padding: var(--mo-text-padding, 0px);
    gap: var(--mo-text-gap, 8px);
    background: var(--mo-text-background, transparent);
    border: var(--mo-text-border, none);
    border-radius: var(--mo-text-border-radius, 0px);
    box-shadow: var(--mo-text-box-shadow, none);
    color: var(--mo-text-color, var(--primary-text-color));
    font-family: var(--mo-text-font-family, var(--ha-font-family-body));
    font-size: var(--mo-text-font-size, var(--mo-text-size, 20px));
  }

  .element {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    min-width: 0;
  }

  .single-element .element {
    flex: 0 0 auto;
    align-self: auto;
  }

  .icon-container {
    flex: 0 0 auto;
    align-items: center;
    justify-content: var(--mo-text-icon-horizontal-alignment, start);
    align-self: var(--mo-text-icon-vertical-alignment, center);
  }

  .icon {
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: var(--mo-text-icon-size, var(--mo-text-size, 20px));
    height: var(--mo-text-icon-size, var(--mo-text-size, 20px));
    line-height: 1;
    vertical-align: middle;
    color: var(--mo-text-icon-color, currentColor);
    --mdc-icon-size: var(--mo-text-icon-size, var(--mo-text-size, 20px));
  }

  .fixed-text {
    flex: 1 1 auto;
    justify-content: var(--mo-text-text-horizontal-alignment, start);
    align-self: var(--mo-text-text-vertical-alignment, center);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .entity-value {
    flex: 1 1 auto;
    justify-content: var(--mo-text-entity-horizontal-alignment, end);
    align-self: var(--mo-text-entity-vertical-alignment, center);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;
