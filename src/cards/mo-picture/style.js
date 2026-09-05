import { css } from 'lit';

export const pictureStyle = css`
  :host {
    position: relative;
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
  }

  :host([invisible]) {
    visibility: hidden;
  }

  :host([invisible-freespace]) {
    display: none;
  }

  ha-card {
    position: absolute;
    inset: 0;
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    box-sizing: border-box;
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    padding: 0;
    background: transparent;
    border: none;
    border-radius: 0;
    box-shadow: none;
  }

  .picture-area {
    position: relative;
    grid-row: 2;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
  }

  .picture-area img {
    position: absolute;
    inset: 0;
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    min-width: 0;
    min-height: 0;
    object-fit: contain;
    object-position: center;
  }

  .picture-text {
    display: block;
    grid-row: 1;
    justify-self: start;
    align-self: start;
    box-sizing: border-box;
    min-width: 0;
    max-width: 100%;
    overflow: hidden;
    overflow-wrap: anywhere;
    color: var(--primary-text-color);
    font-family: var(--ha-font-family-body);
    line-height: 1.25;
    text-align: left;
  }
`;
