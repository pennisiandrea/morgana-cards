import { css } from 'lit';

export const windowStyle = css`
  :host {
    display: block;
    height: 100%;
  }

  ha-card {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    overflow: var(--mo-window-overflow, visible);
    padding: var(--mo-window-padding, 0px);
    background: var(--mo-window-background, transparent);
    border: var(--mo-window-border, none);
    border-radius: var(--mo-window-border-radius, var(--ha-card-border-radius, 12px));
    box-shadow: var(--mo-window-box-shadow, none);
  }

  .window-header {
    display: flex;
    grid-row: 1;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    column-gap: var(--mo-window-header-column-gap, 16px);
    row-gap: var(--mo-window-header-row-gap, 8px);
    margin-bottom: var(--mo-window-header-gap, 0px);
    color: var(--primary-text-color);
    font-family: var(--ha-font-family-body);
  }

  .window-header.stacked {
    flex-direction: column;
    align-items: flex-start;
  }

  .header-group {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    max-width: 100%;
    min-width: 0;
    gap: var(--mo-window-header-element-gap, 8px);
    white-space: nowrap;
  }

  .header-right { margin-left: auto; }
  .stacked .header-right { margin-left: 0; }

  .header-icon {
    flex: 0 0 auto;
    width: var(--mo-window-icon-size, 40px);
    height: var(--mo-window-icon-size, 40px);
    --mdc-icon-size: var(--mo-window-icon-size, 40px);
  }

  .header-title {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: var(--mo-window-title-size, 40px);
  }

  .entity-description { 
    font-size: var(--mo-window-entity-description-size, 20px);
    color: var(--secondary-text-color);
  }
  .entity-value { 
    font-size: var(--mo-window-entity-value-size, 20px);
    color: var(--secondary-text-color);
  }

  .window-content {
    display: grid;
    grid-row: 2;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
  }

  .window-item {
    display: grid;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
  }

  .window-item > * { display: block; max-width: 100%; }
  .stretch-horizontal > * { width: 100%; }
  .stretch-vertical > * { height: 100%; }

  .window-item.fills-container {
    position: relative;
    display: block;
    overflow: hidden;
  }

  .window-item.fills-container > * {
    position: absolute;
    inset: 0;
    display: block;
    box-sizing: border-box;
    width: auto;
    height: auto;
    max-width: none;
    min-width: 0;
    min-height: 0;
  }

  .error {
    box-sizing: border-box;
    padding: 12px;
    color: var(--error-color, #db4437);
  }
`;
