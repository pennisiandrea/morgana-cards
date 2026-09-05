import { css, unsafeCSS } from 'lit';


export const DEFAULTS = {
  aspectRatio: '1.8',

  width: '84px',
  height: '46px',
  
  borderRadius: '8px',
  transitionTime: '150ms',

  symbolWidth: '2px',

  bkgColor: '#65656540',
  thumbOffColor: '#9e9e9e',
  thumbOnColor: '#ffffff',
  symbolOffColor: '#ffffff',
  symbolOnColor: '#000000',
};


export const switchStyle = css`

  .switch {
    position: relative;
    display: block;

    width:
      var(
        --mo-switch-width,
        ${unsafeCSS(DEFAULTS.width)}
      );

    height:
      var(
        --mo-switch-height,
        ${unsafeCSS(DEFAULTS.height)}
      );

    aspect-ratio:
      ${unsafeCSS(DEFAULTS.aspectRatio)};

    max-width: 100%;

    padding: 0;
    margin: 0;

    box-sizing: border-box;
    overflow: hidden;

    cursor: pointer;

    appearance: none;
    font: inherit;

    background:
      var(
        --mo-switch-bkg-color,
        ${unsafeCSS(DEFAULTS.bkgColor)}
      );

    border: none;

    border-radius:
      var(
        --mo-switch-border-radius,
        ${unsafeCSS(DEFAULTS.borderRadius)}
      );
  }


  .dynamic-size .switch {
    width: auto;
    height: 100%;
  }


  .thumb {
    position: absolute;

    top: 0;
    left: 0;

    height: 100%;
    aspect-ratio: 1.3 / 1;

    display: flex;
    align-items: center;
    justify-content: center;

    background:
      var(
        --mo-switch-thumb-off-color,
        ${unsafeCSS(DEFAULTS.thumbOffColor)}
      );

    color:
      var(
        --mo-switch-symbol-off-color,
        ${unsafeCSS(DEFAULTS.symbolOffColor)}
      );

    border-radius:
      var(
        --mo-switch-border-radius,
        ${unsafeCSS(DEFAULTS.borderRadius)}
      );

    transform: translateX(0);

    transition:
      left
      var(
        --mo-switch-transition-time,
        ${unsafeCSS(DEFAULTS.transitionTime)}
      ),

      transform
      var(
        --mo-switch-transition-time,
        ${unsafeCSS(DEFAULTS.transitionTime)}
      )
      ease,

      background-color
      var(
        --mo-switch-transition-time,
        ${unsafeCSS(DEFAULTS.transitionTime)}
      )
      ease,

      color
      var(
        --mo-switch-transition-time,
        ${unsafeCSS(DEFAULTS.transitionTime)}
      );
  }


  .switch.on .thumb {
    left: 100%;
    transform: translateX(-100%);

    background:
      var(
        --mo-control-active-color,
        var(
          --mo-switch-thumb-on-color,
          ${unsafeCSS(DEFAULTS.thumbOnColor)}
        )
      );

    color:
      var(
        --mo-switch-symbol-on-color,
        ${unsafeCSS(DEFAULTS.symbolOnColor)}
      );
  }


  .switch.off .symbol {
    height: 25%;
    aspect-ratio: 1 / 1;

    border: 2px solid currentColor;
    border-radius: 50%;

    box-sizing: border-box;
  }


  .switch.on .symbol {
    width:
      var(
        --mo-switch-symbol-width,
        ${unsafeCSS(DEFAULTS.symbolWidth)}
      );

    height: 25%;

    background: currentColor;

    border-radius: 2px;
  }


  .switch:disabled {
    opacity: 1;
    cursor: default;
  }

`;
