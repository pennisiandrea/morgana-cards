import { css } from 'lit';

export const iconStyle = css`
  .icon-button {
    display: grid;
    place-items: center;
    box-sizing: border-box;
    width: var(--mo-icon-size, 40px);
    height: var(--mo-icon-size, 40px);
    padding: 0;
    margin: 0;
    color: var(--mo-icon-color, #9e9e9e);
    background: transparent;
    border: none;
    border-radius: 0;
    box-shadow: none;
    appearance: none;
    cursor: pointer;
  }

  .icon-button:disabled {
    opacity: 1;
    cursor: default;
  }

  .icon-button:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }

  .icon-mode-icon {
    display: grid;
    place-items: center;
    width: var(--mo-icon-size, 40px);
    height: var(--mo-icon-size, 40px);
    --mdc-icon-size: var(--mo-icon-size, 40px);
  }
`;
