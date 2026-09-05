import { css, unsafeCSS } from 'lit';


export const DEFAULTS = {

  aspectRatio: '1.8',

  width: '84px',

  height: '46px',

  borderRadius: '8px',

  transitionTime: '150ms',

  bkgColor: '#ffffff',

  feedbackBkgColor: '#FFC107',

  iconColor: '#000000',

  iconSize: '24px',
};


export const pushbuttonStyle = css`

  .pushbutton {
    position: relative;

    display: flex;
    align-items: center;
    justify-content: center;

    width:
      var(
        --mo-pushbutton-width,
        ${unsafeCSS(DEFAULTS.width)}
      );

    height:
      var(
        --mo-pushbutton-height,
        ${unsafeCSS(DEFAULTS.height)}
      );

    aspect-ratio:
      ${unsafeCSS(DEFAULTS.aspectRatio)};

    max-width: 100%;

    padding: 0;
    margin: 0;

    box-sizing: border-box;

    appearance: none;
    font: inherit;

    cursor: pointer;

    background:
      var(
        --mo-pushbutton-bkg-color,
        ${unsafeCSS(DEFAULTS.bkgColor)}
      );

    border: none;

    border-radius:
      var(
        --mo-pushbutton-border-radius,
        ${unsafeCSS(DEFAULTS.borderRadius)}
      );

    transition:
      background-color
      var(
        --mo-pushbutton-transition-time,
        ${unsafeCSS(DEFAULTS.transitionTime)}
      )
      ease,

      transform
      var(
        --mo-pushbutton-transition-time,
        ${unsafeCSS(DEFAULTS.transitionTime)}
      )
      ease;
  }


  .dynamic-size .pushbutton {
    width: auto;
    height: 100%;
  }


  .pushbutton-icon {

    color:
      var(
        --mo-pushbutton-icon-color,
        ${unsafeCSS(DEFAULTS.iconColor)}
      );

    --mdc-icon-size:
      var(
        --mo-pushbutton-icon-size,
        ${unsafeCSS(DEFAULTS.iconSize)}
      );
  }


  .pushbutton.feedback {

    background:
      var(
        --mo-pushbutton-feedback-bkg-color,
        var(
          --mo-control-active-color,
          ${unsafeCSS(DEFAULTS.feedbackBkgColor)}
        )
      );
  }


  .pushbutton:active:not(:disabled) {
    transform: scale(0.94);
  }


  .pushbutton:disabled {
    opacity: 1;
    cursor: default;
  }

`;
