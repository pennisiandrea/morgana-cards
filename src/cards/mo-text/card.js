import { LitElement, html, nothing } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';

import {
  evaluateInvisibility,
  shouldInvisibilityUpdate,
  validateInvisibility,
} from '../invisibility.js';
import { textStyle } from './style.js';

const ALIGNMENTS = ['start', 'center', 'end', 'stretch'];
const ELEMENTS = ['icon', 'text', 'entity'];
const ENTITY_FORMATS = ['state', 'relative'];
const INVALID_ENTITY_STATES = new Set(['unknown', 'unavailable']);

function hasValidEntityState(state) {
  return Boolean(state && !INVALID_ENTITY_STATES.has(state.state));
}

function validateAlignment(config, property) {
  if (property in config && !ALIGNMENTS.includes(config[property])) {
    throw new Error(`${property} must be one of: ${ALIGNMENTS.join(', ')}.`);
  }
}

function alignmentField(name, defaultValue) {
  return {
    name,
    default: defaultValue,
    selector: {
      select: {
        mode: 'dropdown',
        options: ALIGNMENTS.map((value) => ({ label: value, value })),
      },
    },
  };
}

export class MoText extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
  };

  static styles = textStyle;

  setConfig(config) {
    if (!config || !ELEMENTS.some((property) => config[property] != null && config[property] !== '')) {
      throw new Error('mo-text requires at least one of: icon, text, or entity.');
    }

    validateInvisibility(config.invisibility);

    for (const element of ELEMENTS) {
      validateAlignment(config, `${element}_horizontal_alignment`);
      validateAlignment(config, `${element}_vertical_alignment`);
    }

    if ('entity_format' in config && !ENTITY_FORMATS.includes(config.entity_format)) {
      throw new Error(`entity_format must be one of: ${ENTITY_FORMATS.join(', ')}.`);
    }

    if (config.entity_format === 'relative' && !config.entity) {
      throw new Error('entity_format: relative requires entity.');
    }

    if (config.entity_format === 'relative' && !config.reference_time_entity) {
      throw new Error('entity_format: relative requires reference_time_entity.');
    }

    this.config = {
      ...config,
      size: config.size ?? 20,
      entity_format: config.entity_format ?? 'state',
      icon_horizontal_alignment: config.icon_horizontal_alignment ?? 'start',
      icon_vertical_alignment: config.icon_vertical_alignment ?? 'center',
      text_horizontal_alignment: config.text_horizontal_alignment ?? 'start',
      text_vertical_alignment: config.text_vertical_alignment ?? 'center',
      entity_horizontal_alignment: config.entity_horizontal_alignment ?? 'end',
      entity_vertical_alignment: config.entity_vertical_alignment ?? 'center',
      invisibility: config.invisibility
        ? { ...config.invisibility, freespace: config.invisibility.freespace ?? true }
        : undefined,
    };

    this._referenceState = undefined;
    this._browserToReferenceOffset = undefined;
  }

  get isInvisible() {
    return evaluateInvisibility(this.config?.invisibility, this.hass);
  }

  get entityValue() {
    const state = this.hass?.states?.[this.config.entity];
    if (!hasValidEntityState(state)) return '-';

    if (this.config.entity_format === 'relative') {
      return this.relativeEntityValue(state);
    }

    const value = this.hass?.formatEntityState?.(state) ?? state.state;
    return value == null || value === '' ? '-' : value;
  }

  relativeEntityValue(state) {
    const referenceState = this.hass?.states?.[this.config.reference_time_entity];
    if (!hasValidEntityState(referenceState)) return '-';

    const targetTime = Date.parse(state.state);
    const referenceTime = Date.parse(referenceState.state);
    if (!Number.isFinite(targetTime) || !Number.isFinite(referenceTime)) {
      return '-';
    }

    if (this._referenceState !== referenceState) {
      this._referenceState = referenceState;
      this._browserToReferenceOffset = Date.now() - referenceTime;
    }

    // ha-relative-time compares with Date.now(). Shift the target by the
    // browser/reference offset so its result is anchored to Home Assistant's
    // reference entity instead of the browser wall clock.
    const adjustedTarget = new Date(targetTime + this._browserToReferenceOffset);

    return html`
      <ha-relative-time
        .hass=${this.hass}
        .datetime=${adjustedTarget}
        .capitalize=${true}
      ></ha-relative-time>
    `;
  }

  willUpdate() {
    const invisible = this.isInvisible;
    const freespace = this.config?.invisibility?.freespace ?? true;
    this.toggleAttribute('invisible', invisible);
    this.toggleAttribute('invisible-freespace', invisible && freespace);
  }

  shouldUpdate(changedProperties) {
    if (changedProperties.has('config')) return true;
    if (!changedProperties.has('hass')) return true;

    const oldHass = changedProperties.get('hass');
    if (!oldHass) return true;
    if (shouldInvisibilityUpdate(this.config?.invisibility, this.hass, oldHass)) return true;

    const entity = this.config?.entity;
    if (entity && oldHass.states[entity] !== this.hass.states[entity]) return true;

    const referenceEntity = this.config?.entity_format === 'relative'
      ? this.config.reference_time_entity
      : undefined;
    return Boolean(
      referenceEntity
      && oldHass.states[referenceEntity] !== this.hass.states[referenceEntity]
    );
  }

  render() {
    if (!this.config || !this.hass) return nothing;

    const visibleElements = ELEMENTS.filter(
      (element) => this.config[element] != null && this.config[element] !== ''
    );
    const singleElement = visibleElements.length === 1
      ? visibleElements[0]
      : undefined;
    const size = typeof this.config.size === 'number'
      ? `${this.config.size}px`
      : this.config.size;
    const styles = {
      '--mo-text-size': size,
      ...(this.config.color ? { '--mo-text-color': this.config.color } : {}),
      ...(singleElement
        ? {
            'justify-content': this.config[`${singleElement}_horizontal_alignment`],
            'align-items': this.config[`${singleElement}_vertical_alignment`],
          }
        : {}),
      ...Object.fromEntries(ELEMENTS.flatMap((element) => [
        [`--mo-text-${element}-horizontal-alignment`, this.config[`${element}_horizontal_alignment`]],
        [`--mo-text-${element}-vertical-alignment`, this.config[`${element}_vertical_alignment`]],
      ])),
    };

    return html`
      <ha-card
        class=${singleElement ? 'single-element' : ''}
        style=${styleMap(styles)}
      >
        ${this.config.icon
          ? html`
              <span class="element icon-container">
                <ha-icon class="icon" .icon=${this.config.icon}></ha-icon>
              </span>
            `
          : nothing}
        ${this.config.text != null && this.config.text !== ''
          ? html`<span class="element fixed-text">${this.config.text}</span>`
          : nothing}
        ${this.config.entity
          ? html`<span class="element entity-value">${this.entityValue}</span>`
          : nothing}
      </ha-card>
    `;
  }

  getCardSize() {
    return 1;
  }

  getGridOptions() {
    return { columns: 6, rows: 1, min_columns: 1, min_rows: 1 };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'icon', selector: { icon: {} } },
        { name: 'text', selector: { text: {} } },
        { name: 'entity', selector: { entity: {} } },
        {
          name: 'entity_format',
          default: 'state',
          selector: {
            select: {
              mode: 'dropdown',
              options: ENTITY_FORMATS.map((value) => ({ label: value, value })),
            },
          },
        },
        { name: 'reference_time_entity', selector: { entity: {} } },
        { name: 'color', selector: { text: {} } },
        {
          name: 'size',
          default: 20,
          selector: { number: { min: 1, max: 200, mode: 'box', unit_of_measurement: 'px' } },
        },
        alignmentField('icon_horizontal_alignment', 'start'),
        alignmentField('icon_vertical_alignment', 'center'),
        alignmentField('text_horizontal_alignment', 'start'),
        alignmentField('text_vertical_alignment', 'center'),
        alignmentField('entity_horizontal_alignment', 'end'),
        alignmentField('entity_vertical_alignment', 'center'),
      ],
      computeLabel: (schema) => ({
        icon: 'Icon',
        text: 'Text',
        entity: 'Entity',
        entity_format: 'Entity format',
        reference_time_entity: 'Reference time entity',
        color: 'Color',
        size: 'Size',
        icon_horizontal_alignment: 'Icon horizontal alignment',
        icon_vertical_alignment: 'Icon vertical alignment',
        text_horizontal_alignment: 'Text horizontal alignment',
        text_vertical_alignment: 'Text vertical alignment',
        entity_horizontal_alignment: 'Entity horizontal alignment',
        entity_vertical_alignment: 'Entity vertical alignment',
      })[schema.name],
      computeHelper: (schema) => ({
        color: 'Hexadecimal color, for example #FFC107.',
        reference_time_entity: 'Current Home Assistant time as an ISO 8601 timestamp.',
      })[schema.name],
    };
  }

  static getStubConfig() {
    return { text: 'Morgana text', size: 20 };
  }
}

if (!customElements.get('mo-text')) {
  customElements.define('mo-text', MoText);
}
