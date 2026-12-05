import { LitElement } from 'lit';

import { cardStyle } from './style.js';
import { renderTemplate} from './template.js';
import {
  activateControl,
  handleModeStateChange,
  modeStyles,
  shouldModeUpdate,
  validateModeConfig,
} from './modes/index.js';
import { evaluateDisable, shouldDisableUpdate, validateDisable } from './disable.js';
import {
  evaluateInvisibility,
  shouldInvisibilityUpdate,
  validateInvisibility,
} from '../invisibility.js';

export class MoControlCard extends LitElement {

  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    preview: { type: Boolean, attribute: false },

    _previewState: { state: true },
  };

  setConfig(config) {

    validateDisable(config.disable);
    validateInvisibility(config.invisibility);
    validateModeConfig(config);

    const newConfig = {
      ...config,
      mode: config.mode ?? 'switch',
      layout: config.layout ?? 'no-text',
      dynamic_size: config.dynamic_size ?? false,
      disable: config.disable
        ? {
            ...config.disable,
            showicon: config.disable.showicon ?? true,
          }
        : undefined,
      invisibility: config.invisibility
        ? {
            ...config.invisibility,
            freespace: config.invisibility.freespace ?? true,
          }
        : undefined,
    };

    const entityChanged =
      this.config?.entity !== newConfig.entity;

    const modeChanged =
      this.config?.mode !== newConfig.mode;

    const switchEntityChanged =
      this.config?.switch_entity !== newConfig.switch_entity;

    this.config = newConfig;

    if (entityChanged || switchEntityChanged || modeChanged) {
      this._previewState = undefined;
    }
  }

  render() { 
    if (!this.hass || !this.config) {
      return;
    }

    return renderTemplate(this);
  }

  willUpdate() {
    const invisible = this.isInvisible;
    const freespace = this.config?.invisibility?.freespace ?? true;

    this.toggleAttribute('invisible', invisible);
    this.toggleAttribute('invisible-freespace', invisible && freespace);
  }

  updated(changedProperties) {
    if (!changedProperties.has('hass')) return;
    const oldHass = changedProperties.get('hass');
    if (oldHass) handleModeStateChange(this, oldHass);
  }

  static styles = [
    cardStyle,
    ...modeStyles,
  ];

    getCardSize() {
    return 1;
  }

  getGridOptions() {

    const layout =
      this.config?.layout ?? 'no-text';

    if (this.config?.mode === 'climate') {
      return layout === 'text-column'
        ? { columns: 5, rows: 2, min_columns: 4, min_rows: 2 }
        : { columns: 6, rows: 1, min_columns: 4, min_rows: 1 };
    }

    if (this.config?.mode === 'icon') {
      return { columns: 1, rows: 1, min_columns: 1, min_rows: 1 };
    }

    if (this.config?.mode === 'timer') {
      return { columns: 12, rows: 1, min_columns: 6, min_rows: 1 };
    }

    switch (layout) {

      case 'text-row':
        return {
          columns: 6,
          rows: 1,
          min_columns: 3,
          min_rows: 1,
        };

      case 'text-column':
        return {
          columns: 3,
          rows: 2,
          min_columns: 3,
          min_rows: 2,
        };

      case 'no-text':
      default:
        return {
          columns: 3,
          rows: 1,
          min_columns: 3,
          min_rows: 1,
        };
    }
  }

  _activate(event) {
    if (this.isDisabled) {
      return;
    }

    activateControl(this,event);
  }

  get isDisabled() {
    return evaluateDisable(this.config?.disable, this.hass);
  }

  get isInvisible() {
    return evaluateInvisibility(this.config?.invisibility, this.hass);
  }

  shouldUpdate(changedProperties) {

    if (
      changedProperties.has('config') ||
      changedProperties.has('preview') ||
      changedProperties.has('_previewState')
    ) {
      return true;
    }

    if (changedProperties.has('hass')) {

      const oldHass =
        changedProperties.get('hass');

      if (!oldHass) {
        return true;
      }

      if (shouldDisableUpdate(this.config?.disable, this.hass, oldHass)) {
        return true;
      }

      if (shouldInvisibilityUpdate(this.config?.invisibility, this.hass, oldHass)) {
        return true;
      }

      return shouldModeUpdate(
        this,
        oldHass
      );
    }

    return true;
  }

  static getConfigForm() {
    return {
      schema: [
        {
          name: 'mode',
          required: true,
          default: 'switch',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                {
                  label: 'Switch',
                  value: 'switch',
                },
                {
                  label: 'Push button',
                  value: 'pushbutton',
                },
                {
                  label: 'Climate',
                  value: 'climate',
                },
                {
                  label: 'Select',
                  value: 'select',
                },
                {
                  label: 'Icon',
                  value: 'icon',
                },
                {
                  label: 'Timer',
                  value: 'timer',
                },
              ],
            },
          },
        },

        {
          name: 'entity',
          selector: {
            entity: {},
          },
        },

        {
          name: 'layout',
          default: 'no-text',
          selector: {
            select: {
              mode: 'list',
              options: [
                {
                  label: 'No text',
                  value: 'no-text',
                },
                {
                  label: 'Text row',
                  value: 'text-row',
                },
                {
                  label: 'Text column',
                  value: 'text-column',
                },
              ],
            },
          },
        },

        {
          name: 'active_color',
          selector: {
            text: {},
          },
        },

        {
          name: 'dynamic_size',
          default: false,
          selector: {
            boolean: {},
          },
        },

        {
          name: 'text',
          selector: {
            text: {},
          },
        },

        {
          name: 'icon',
          selector: {
            icon: {},
          },
        },

        {
          name: 'tap_action',
          selector: {
            ui_action: {},
          },
        },

        {
          name: 'button_icon',
          selector: {
            icon: {},
          },
        },

        {
          name: 'switch_entity',
          selector: {
            entity: {
              domain: ['automation', 'input_boolean', 'switch'],
            },
          },
        },

        {
          name: 'timer_durations',
          selector: {
            object: {},
          },
        },

        {
          name: 'step',
          default: 0.1,
          selector: {
            number: {
              min: 0.1,
              max: 10,
              step: 0.1,
              mode: 'box',
            },
          },
        },

        {
          name: 'disable',
          selector: {
            object: {},
          },
        },

        {
          name: 'invisibility',
          selector: {
            object: {},
          },
        },
      ],
      computeLabel: (schema) => {
        switch (schema.name) {
          case 'mode':
            return 'Mode';

          case 'entity':
            return 'Entity';

          case 'layout':
            return 'Layout';

          case 'active_color':
            return 'Active color';

          case 'dynamic_size':
            return 'Dynamic size';

          case 'text':
            return 'Text';

          case 'icon':
            return 'Icon';

          case 'tap_action':
            return 'Tap action';
          
          case 'button_icon':
            return 'Button icon';

          case 'switch_entity':
            return 'Timer switch entity';

          case 'timer_durations':
            return 'Timer durations';

          case 'step':
            return 'Step';

          case 'disable':
            return 'Disable';

          case 'invisibility':
            return 'Invisibility';

          default:
            return undefined;
        }
      },

      computeHelper: (schema) => {
        if (schema.name === 'text') {
          return 'Used with text layouts, as the Timer label, and to label Icon mode for accessibility.';
        }

        if (schema.name === 'icon') {
          return 'Descriptive icon for text layouts and Timer mode, or the displayed icon in Icon mode.';
        }

        if (schema.name === 'entity') {
          return 'Timer mode requires a timer entity; other entity-based modes use their corresponding domain.';
        }

        if (schema.name === 'switch_entity') {
          return 'Automation, input boolean, or switch controlled by the right-hand switch in Timer mode.';
        }

        if (schema.name === 'timer_durations') {
          return 'Timer mode options as a list of positive seconds or HH:MM:SS values.';
        }

        if (schema.name === 'step') {
          return 'Climate mode temperature change applied by each −/+ click.';
        }

        if (schema.name === 'active_color') {
          return 'Hexadecimal color, for example #FFC107.';
        }

        if (schema.name === 'dynamic_size') {
          return 'Adapt the control size to the available space.';
        }

        if (schema.name === 'disable') {
          return 'Object containing condition and optional showicon.';
        }

        if (schema.name === 'invisibility') {
          return 'Object containing condition and optional freespace.';
        }

        return undefined;
      },
    };
  }

  static getStubConfig() {
    return {
      mode: 'switch',
      layout: 'no-text',
      dynamic_size: false,
    };
  }
}

if (!customElements.get('mo-control-card')) {
  customElements.define('mo-control-card', MoControlCard);
}
