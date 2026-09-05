import { css } from 'lit';

export const selectStyle = css`
  .select-control {
    display: block;
    box-sizing: border-box;
    width: var(--mo-select-width, 84px);
    max-width: 100%;
    height: var(--mo-select-height, 46px);
    padding: 0;
    color: var(--primary-text-color);
    background: var(--mo-select-bkg-color, #65656540);
    border: none;
    border-radius: var(--mo-select-border-radius, 8px);
    outline: none;
    box-shadow: none;
    font-family: var(--ha-font-family-body);
    font-size: var(--ha-font-size-xl);
    line-height: var(--ha-line-height-condensed);
    text-align: right;
    cursor: pointer;
  }

  .dynamic-size .select-control { height: 100%; }
  .select-control:disabled { opacity: 1; cursor: default; }

  .select-control:focus,
  .select-control:focus-visible,
  .select-control:active {
    border: none;
    outline: none;
    box-shadow: none;
  }

  .select-control option {
    color: var(--primary-text-color);
    background: var(--mo-select-option-bkg-color, #656565);
  }
`;
