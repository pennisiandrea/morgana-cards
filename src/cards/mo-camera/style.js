import { css } from 'lit';

export const cameraStyle = css`
  :host {
    display: grid;
    place-items: center;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
  }

  ha-card {
    position: relative;
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    background: #000;
    border: var(--mo-camera-border, none);
    border-radius: var(--mo-camera-border-radius, var(--ha-card-border-radius, 12px));
    box-shadow: var(--mo-camera-box-shadow, var(--ha-card-box-shadow, none));
  }

  ha-card:fullscreen,
  ha-card:-webkit-full-screen {
    width: 100vw !important;
    height: 100vh !important;
    border: none;
    border-radius: 0;
  }

  ha-camera-stream {
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    min-width: 0;
    min-height: 0;
    object-fit: contain;
    --video-max-height: 100%;
  }

  .fullscreen-button {
    position: absolute;
    z-index: 1;
    top: var(--mo-camera-fullscreen-button-offset, 8px);
    right: var(--mo-camera-fullscreen-button-offset, 8px);
    display: grid;
    place-items: center;
    box-sizing: border-box;
    width: var(--mo-camera-fullscreen-button-size, 40px);
    height: var(--mo-camera-fullscreen-button-size, 40px);
    padding: 0;
    color: var(--mo-camera-fullscreen-icon-color, #fff);
    background: var(--mo-camera-fullscreen-button-background, #00000080);
    border: var(--mo-camera-fullscreen-button-border, none);
    border-radius: var(--mo-camera-fullscreen-button-border-radius, 50%);
    cursor: pointer;
  }

  .fullscreen-button:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  .fullscreen-icon {
    width: var(--mo-camera-fullscreen-icon-size, 24px);
    height: var(--mo-camera-fullscreen-icon-size, 24px);
    --mdc-icon-size: var(--mo-camera-fullscreen-icon-size, 24px);
  }
`;
