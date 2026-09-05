import { css } from 'lit';

export const gridStyle = css`
  :host {
    display: block;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
  }

  ha-card {
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: var(--mo-grid-overflow, visible);
    padding: var(--mo-grid-padding, 0px);
    background: transparent;
    border: none;
    border-radius: 0;
    box-shadow: none;
  }

  .grid {
    display: grid;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    gap: var(--mo-grid-gap, 0px);
    align-content: start;
  }

  .grid-item {
    display: grid;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    justify-self: stretch;
    align-self: stretch;
  }

  .grid-item-aligner {
    display: grid;
    box-sizing: border-box;
    max-width: 100%;
    max-height: 100%;
    min-width: 0;
    min-height: 0;
  }

  .grid-item-aligner.fills-container {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  .grid-item-aligner > * {
    display: block;
    box-sizing: border-box;
    max-width: 100%;
    max-height: 100%;
    min-width: 0;
    min-height: 0;
  }

  .grid-item-aligner.fills-container > * {
    position: absolute;
    inset: 0;
    width: auto;
    height: auto;
    max-width: none;
    max-height: none;
  }

  .error {
    box-sizing: border-box;
    padding: 12px;
    color: var(--error-color, #db4437);
  }
`;
