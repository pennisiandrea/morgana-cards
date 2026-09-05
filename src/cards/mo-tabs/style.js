import { css } from 'lit';

export const tabsStyle = css`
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
    overflow: var(--mo-tabs-overflow, hidden);
    padding: var(--mo-tabs-padding, 0px);
    background: var(--mo-tabs-background, transparent);
    border: var(--mo-tabs-border, none);
    border-radius: var(--mo-tabs-border-radius, 0px);
    box-shadow: var(--mo-tabs-box-shadow, none);
    color: var(--mo-tabs-color, var(--primary-text-color));
    font-family: var(--mo-tabs-font-family, var(--ha-font-family-body));
  }

  .tab-list {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: flex-start;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    gap: var(--mo-tabs-tab-gap, 2px);
    padding: var(--mo-tabs-header-padding, 0px);
    margin: 0 0 var(--mo-tabs-content-gap, 0px);
    overflow-x: auto;
    scrollbar-width: thin;
  }

  .tab {
    position: relative;
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    gap: var(--mo-tabs-label-gap, 6px);
    padding: var(--mo-tabs-tab-padding, 10px);
    margin: 0;
    color: var(--mo-tabs-tab-color, var(--secondary-text-color));
    background: var(--mo-tabs-tab-background, transparent);
    border: var(--mo-tabs-tab-border, none);
    border-radius: var(--mo-tabs-tab-border-radius, 8px 8px 0 0);
    box-shadow: none;
    font: inherit;
    font-size: var(--mo-tabs-font-size, 20px);
    line-height: var(--mo-tabs-line-height, 1.25);
    white-space: nowrap;
    cursor: pointer;
    transition: color var(--mo-tabs-transition-time, 180ms) ease,
      background-color var(--mo-tabs-transition-time, 180ms) ease;
  }

  .tab:hover {
    background: var(--mo-tabs-tab-hover-background, rgba(127, 127, 127, 0.10));
  }

  .tab.active {
    color: var(--mo-tabs-active-color, var(--primary-text-color));
    background: var(--mo-tabs-active-background, rgba(127, 127, 127, 0.2));
  }

  .tab.active::after {
    content: '';
    position: absolute;
    right: var(--mo-tabs-indicator-inset, 8px);
    bottom: 0;
    left: var(--mo-tabs-indicator-inset, 8px);
    height: var(--mo-tabs-indicator-height, 2px);
    border-radius: var(--mo-tabs-indicator-radius, 999px);
    background: var(--mo-tabs-indicator-color, #FFC107);
  }

  .tab-icon {
    flex: 0 0 auto;
    width: var(--mo-tabs-icon-size, 25px);
    height: var(--mo-tabs-icon-size, 25px);
    color: var(--mo-tabs-icon-color, currentColor);
    --mdc-icon-size: var(--mo-tabs-icon-size, 25px);
  }

  .tab-label { overflow: hidden; text-overflow: ellipsis; }

  .pages {
    position: relative;
    display: block;
    flex: 1 1 auto;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 0;
    padding: var(--mo-tabs-content-padding, 0px);
    overflow: var(--mo-tabs-page-overflow, hidden);
    background: var(
      --mo-tabs-page-background,
      linear-gradient(to bottom, rgba(127, 127, 127, 0.2), rgba(127, 127, 127, 0))
    );
    border-radius: var(--mo-tabs-page-border-radius, 8px);
  }

  .pages.first-active {
    border-top-left-radius: var(--mo-tabs-first-page-top-left-radius, 0px);
  }

  .page {
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
  }

  .page[hidden] { display: none !important; }

  .card-item {
    display: block;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    margin: 0 0 var(--mo-tabs-card-gap, 0px);
  }

  .card-item:last-child { margin-bottom: 0; }
  .card-item > * { display: block; width: 100%; }

  .card-item.fills-container:only-child {
    position: relative;
    height: 100%;
    overflow: hidden;
  }

  .card-item.fills-container:only-child > * {
    position: absolute;
    inset: 0;
    box-sizing: border-box;
    width: auto;
    height: auto;
    min-width: 0;
    min-height: 0;
  }

  .error { padding: 8px; color: var(--error-color, #db4437); }
`;
