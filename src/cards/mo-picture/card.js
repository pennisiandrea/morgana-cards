import { LitElement, html, nothing } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';

import {
  evaluateInvisibility,
  shouldInvisibilityUpdate,
  validateInvisibility,
} from '../invisibility.js';
import { pictureStyle } from './style.js';

export class MoPicture extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
  };

  static styles = pictureStyle;

  setConfig(config) {
    if (!config?.entity || typeof config.entity !== 'string') {
      throw new Error('mo-picture requires an image entity.');
    }
    if (!config.entity.startsWith('image.')) {
      throw new Error('mo-picture entity must belong to the image domain.');
    }

    validateInvisibility(config.invisibility);

    this.config = {
      ...config,
      size: config.size ?? 20,
      invisibility: config.invisibility
        ? { ...config.invisibility, freespace: config.invisibility.freespace ?? true }
        : undefined,
    };
  }

  get isInvisible() {
    return evaluateInvisibility(this.config?.invisibility, this.hass);
  }

  get _stateObj() {
    return this.hass?.states?.[this.config?.entity];
  }

  get _imageUrl() {
    const entityPicture = this._stateObj?.attributes?.entity_picture;
    if (!entityPicture) return undefined;
    return this.hass?.hassUrl?.(entityPicture) ?? entityPicture;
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
    return Boolean(entity && oldHass.states[entity] !== this.hass?.states?.[entity]);
  }

  render() {
    if (!this.config || !this.hass) return nothing;

    const imageUrl = this._imageUrl;
    const alt = this._stateObj?.attributes?.friendly_name ?? this.config.entity;
    const textSize = typeof this.config.size === 'number'
      ? `${this.config.size}px`
      : this.config.size;

    return html`
      <ha-card>
        ${this.config.text != null && this.config.text !== ''
          ? html`<span class="picture-text" style=${styleMap({ 'font-size': textSize })}>${this.config.text}</span>`
          : nothing}
        <div class="picture-area">
          ${imageUrl ? html`<img src=${imageUrl} alt=${alt}>` : nothing}
        </div>
      </ha-card>
    `;
  }

  getCardSize() { return 4; }

  getGridOptions() {
    return { columns: 6, rows: 4, min_columns: 1, min_rows: 1 };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'entity', required: true, selector: { entity: { domain: 'image' } } },
        { name: 'text', selector: { text: {} } },
        {
          name: 'size',
          default: 20,
          selector: { number: { min: 1, max: 200, mode: 'box', unit_of_measurement: 'px' } },
        },
        { name: 'invisibility', selector: { object: {} } },
      ],
      computeLabel: (schema) => ({
        entity: 'Image entity',
        text: 'Text',
        size: 'Text size',
        invisibility: 'Invisibility',
      })[schema.name],
      computeHelper: (schema) => schema.name === 'invisibility'
        ? 'Object containing condition and optional freespace.'
        : undefined,
    };
  }

  static getStubConfig(hass) {
    const entity = Object.keys(hass?.states ?? {}).find((entityId) => entityId.startsWith('image.'));
    return entity ? { entity } : {};
  }
}

if (!customElements.get('mo-picture')) customElements.define('mo-picture', MoPicture);
