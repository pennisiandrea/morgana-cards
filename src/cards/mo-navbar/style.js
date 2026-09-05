import { css } from 'lit';

export const navbarStyle = css`
  :host {
    display: block;
    width: 100%;
    height: 100%;
  }

  ha-card {
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    overflow: var(--mo-navbar-overflow, visible);
    padding: var(--mo-navbar-padding, 0px);
    color: var(--mo-navbar-color, #9e9e9e);
    background: var(--mo-navbar-background, transparent);
    border: var(--mo-navbar-border, none);
    border-radius: var(--mo-navbar-border-radius, 0px);
    box-shadow: var(--mo-navbar-box-shadow, none);
    font-family: var(--mo-navbar-font-family, var(--ha-font-family-body));
  }

  .navbar {
    box-sizing: border-box;
    max-width: 100%;
    min-width: 0;
  }

  .navbar-list {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    box-sizing: border-box;
    max-width: 100%;
    min-width: 0;
    gap: var(--mo-navbar-row-gap, 20px);
    padding: 0;
    margin: 0;
    list-style: none;
  }

  .navbar-row {
    display: block;
    box-sizing: border-box;
    max-width: 100%;
    min-width: 0;
  }

  .navbar-item {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: flex-start;
    box-sizing: border-box;
    max-width: 100%;
    min-width: 0;
    gap: var(--mo-navbar-item-gap, 10px);
    padding: var(--mo-navbar-item-padding, 4px 8px);
    margin: 0;
    color: inherit;
    background: transparent;
    border: none;
    border-radius: var(--mo-navbar-item-border-radius, 6px);
    box-shadow: none;
    font: inherit;
    font-size: var(--mo-navbar-font-size, 30px);
    line-height: var(--mo-navbar-line-height, 1.2);
    text-align: left;
    white-space: nowrap;
    cursor: pointer;
    transform: translateX(0) scale(1);
    transform-origin: left center;
    transition:
      color var(--mo-navbar-transition-time, 180ms) ease,
      background-color var(--mo-navbar-transition-time, 180ms) ease,
      transform var(--mo-navbar-transition-time, 180ms) ease;
  }

  .navbar-item:hover {
    background: var(--mo-navbar-hover-background, rgba(127, 127, 127, 0.10));
  }

  .navbar-item:focus-visible {
    outline: 2px solid var(--mo-navbar-focus-color, var(--primary-color));
    outline-offset: 2px;
  }

  .navbar-item:disabled {
    cursor: default;
    opacity: var(--mo-navbar-disabled-opacity, 0.45);
  }

  .navbar-item.active {
    color: var(--mo-navbar-active-color, var(--primary-text-color));
    transform:
      translateX(var(--mo-navbar-active-offset, 20px))
      scale(var(--mo-navbar-active-scale, 1.2));
  }

  .navbar-icon {
    display: flex;
    align-self: center;
    flex: 0 0 auto;
    width: 1em;
    height: 1em;
    color: var(--mo-navbar-icon-color, currentColor);
    --mdc-icon-size: 1em;
  }

  .navbar-label {
    position: relative;
    display: block;
    align-self: center;
    min-width: 0;
    max-width: 100%;
  }

  .navbar-label-text {
    display: block;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .navbar-label::after {
    content: '';
    position: absolute;
    right: var(--mo-navbar-indicator-inset, 2px);
    bottom: calc(-1 * var(--mo-navbar-indicator-gap, 4px));
    left: var(--mo-navbar-indicator-inset, 2px);
    height: var(--mo-navbar-indicator-height, 2px);
    border-radius: var(--mo-navbar-indicator-radius, 999px);
    background: var(--mo-navbar-indicator-color, #FFC107);
    opacity: 0;
    transform: scaleX(0);
    transform-origin: center;
    transition:
      opacity var(--mo-navbar-transition-time, 180ms) ease,
      transform var(--mo-navbar-transition-time, 180ms) ease;
  }

  .navbar-item.active .navbar-label::after {
    opacity: 1;
    transform: scaleX(1);
  }
`;
