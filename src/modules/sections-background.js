const MODULE_KEY = Symbol.for('morgana-cards.sections-background');
const STYLE_ID = 'mo-sections-background-style';
const SECTION_VIEW_TAG = 'HUI-SECTIONS-VIEW';
const viewStates = new WeakMap();

const styleText = `
  :host .wrapper {
    padding: 0
      var(--mo-sections-column-gap_right, var(--column-gap))
      0
      var(--mo-sections-column-gap_left, var(--column-gap));
    background: var(--mo-sections-rest-background, var(--primary-background-color, transparent));
  }

  :host .container {
    padding:
      var(--mo-sections-row-gap_top, var(--row-gap))
      0
      var(--mo-sections-row-gap_bottom, var(--row-gap));
  }

  .content {
    position: relative;
    isolation: isolate;
    background: transparent;
  }

  .content::before {
    content: '';
    position: absolute;
    z-index: 0;
    grid-column: 1 / 2;
    inset-block-start: calc(-1 * var(--mo-sections-outer-top, 0px));
    inset-block-end: calc(-1 * var(--mo-sections-outer-bottom, 0px));
    inset-inline-start: calc(-1 * var(--mo-sections-outer-start, 0px));
    inset-inline-end: 0;
    pointer-events: none;
    background: var(
      --mo-sections-first-column-background,
      var(--mo-sections-rest-background, var(--primary-background-color, transparent))
    );
  }

  .content > .section {
    position: relative;
    z-index: 1;
  }
`;

function updateOuterOffsets(view, root) {
  const state = viewStates.get(view);
  if (!state || state.root !== root || !view.isConnected) return;

  const wrapperRect = state.wrapper.getBoundingClientRect();
  const contentRect = state.content.getBoundingClientRect();
  const direction = getComputedStyle(state.wrapper).direction;
  const offsets = {
    '--mo-sections-outer-top': Math.max(0, contentRect.top - wrapperRect.top),
    '--mo-sections-outer-bottom': Math.max(0, wrapperRect.bottom - contentRect.bottom),
    '--mo-sections-outer-start': Math.max(0, direction === 'rtl'
      ? wrapperRect.right - contentRect.right
      : contentRect.left - wrapperRect.left),
  };

  for (const [property, value] of Object.entries(offsets)) {
    const cssValue = `${value}px`;
    if (state.content.style.getPropertyValue(property) !== cssValue) {
      state.content.style.setProperty(property, cssValue);
    }
  }
}

function prepareView(view, root) {
  const wrapper = root.querySelector('.wrapper');
  const content = root.querySelector('.content');
  if (!wrapper || !content) return;

  let state = viewStates.get(view);
  if (!state || state.wrapper !== wrapper || state.content !== content) {
    state?.resizeObserver.disconnect();
    state = {
      root,
      wrapper,
      content,
      resizeObserver: new ResizeObserver(() => updateOuterOffsets(view, root)),
    };
    state.resizeObserver.observe(wrapper);
    state.resizeObserver.observe(content);
    viewStates.set(view, state);
  }

  updateOuterOffsets(view, root);
}

function installStyle(view) {
  const root = view.shadowRoot;
  if (!root || !root.querySelector('.content')) return;

  prepareView(view, root);
  if (root.getElementById(STYLE_ID)) return;

  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = styleText;
  root.append(style);
}

function initializeSectionsBackground() {
  if (window[MODULE_KEY]) return;

  const observedRoots = new WeakMap();
  const pendingViews = new WeakSet();

  const observeRoot = (root) => {
    if (observedRoots.has(root)) return;

    const observer = new MutationObserver((records) => {
      if (root instanceof ShadowRoot && root.host.tagName === SECTION_VIEW_TAG) {
        installStyle(root.host);
      }
      for (const record of records) {
        for (const node of record.addedNodes) scanTree(node);
      }
    });
    observer.observe(root, { childList: true, subtree: true });
    observedRoots.set(root, observer);
  };

  const waitForShadowRoot = (view) => {
    if (view.shadowRoot) {
      observeRoot(view.shadowRoot);
      installStyle(view);
      return;
    }
    if (pendingViews.has(view)) return;
    pendingViews.add(view);

    const delays = [0, 50, 200, 1000, 3000];
    const retry = (index) => {
      if (!view.isConnected) {
        pendingViews.delete(view);
        return;
      }
      if (view.shadowRoot) {
        pendingViews.delete(view);
        observeRoot(view.shadowRoot);
        installStyle(view);
        return;
      }
      if (index < delays.length) {
        window.setTimeout(() => retry(index + 1), delays[index]);
      } else {
        pendingViews.delete(view);
      }
    };
    customElements.whenDefined('hui-sections-view').then(() => retry(0));
  };

  function scanTree(node) {
    if (!(node instanceof Document || node instanceof DocumentFragment || node instanceof Element)) return;

    if (node instanceof Element && node.tagName === SECTION_VIEW_TAG) waitForShadowRoot(node);
    if (node.shadowRoot) {
      observeRoot(node.shadowRoot);
      scanTree(node.shadowRoot);
    }

    for (const element of node.querySelectorAll?.('*') ?? []) {
      if (element.tagName === SECTION_VIEW_TAG) waitForShadowRoot(element);
      if (element.shadowRoot) {
        observeRoot(element.shadowRoot);
        scanTree(element.shadowRoot);
      }
    }
  }

  window[MODULE_KEY] = { scan: () => scanTree(document) };
  observeRoot(document);
  scanTree(document);

  let navigationScanPending = false;
  const scheduleScan = () => {
    if (navigationScanPending) return;
    navigationScanPending = true;
    window.requestAnimationFrame(() => {
      navigationScanPending = false;
      scanTree(document);
    });
  };
  window.addEventListener('location-changed', scheduleScan);
  window.addEventListener('resize', scheduleScan);
  document.addEventListener('fullscreenchange', scheduleScan);
  document.addEventListener('webkitfullscreenchange', scheduleScan);
}

initializeSectionsBackground();
