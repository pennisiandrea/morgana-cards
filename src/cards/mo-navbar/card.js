import { LitElement, html, nothing } from 'lit';

import { devLog } from '../utils.js';
import { navbarStyle } from './style.js';
import './editor.js';

const WRITABLE_NUMERIC_DOMAINS = ['input_number', 'number', 'counter'];

function entityDomain(entityId) {
  return typeof entityId === 'string' ? entityId.split('.', 1)[0] : '';
}

export class MoNavbar extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    preview: { type: Boolean, attribute: false },
    _previewValue: { state: true },
  };

  static styles = navbarStyle;

  static async getConfigElement() {
    return document.createElement('mo-navbar-editor');
  }

  setConfig(config) {
    if (!config?.entity) throw new Error('mo-navbar requires a numeric entity.');
    const domain = entityDomain(config.entity);
    if (!WRITABLE_NUMERIC_DOMAINS.includes(domain)) {
      throw new Error(`mo-navbar entity must belong to: ${WRITABLE_NUMERIC_DOMAINS.join(', ')}.`);
    }
    if (!Array.isArray(config.items) || config.items.length === 0) {
      throw new Error('mo-navbar requires a non-empty items array.');
    }

    const values = new Set();
    const items = config.items.map((item, index) => {
      const text = typeof item?.text === 'string' ? item.text.trim() : '';
      const icon = typeof item?.icon === 'string' ? item.icon.trim() : '';
      const rawValue = item?.value;
      const value = Number(rawValue);
      if (!text || !icon) {
        throw new Error(`mo-navbar item ${index + 1} requires text and icon.`);
      }
      if (
        rawValue == null
        || (typeof rawValue === 'string' && rawValue.trim() === '')
        || !Number.isFinite(value)
      ) {
        throw new Error(`mo-navbar item ${index + 1} requires a finite numeric value.`);
      }
      if (domain === 'counter' && !Number.isInteger(value)) {
        throw new Error(`mo-navbar item ${index + 1} requires an integer value for a counter entity.`);
      }
      if (values.has(value)) {
        throw new Error(`mo-navbar item values must be unique; duplicate value ${value}.`);
      }
      values.add(value);
      return { ...item, text, icon, value };
    });

    const entityChanged = this.config?.entity !== config.entity;
    this.config = {
      ...config,
      aria_label: typeof config.aria_label === 'string' && config.aria_label.trim()
        ? config.aria_label.trim()
        : 'Section navigation',
      items,
    };
    if (entityChanged || !items.some((item) => item.value === this._previewValue)) {
      this._previewValue = undefined;
    }
  }

  get _entityState() {
    return this.hass?.states?.[this.config?.entity];
  }

  get _selectedValue() {
    if (this.preview && Number.isFinite(this._previewValue)) return this._previewValue;
    const value = Number(this._entityState?.state);
    return Number.isFinite(value) ? value : undefined;
  }

  get _canSelect() {
    if (this.preview) return true;
    const state = this._entityState?.state;
    return Boolean(this.hass && state && state !== 'unavailable' && state !== 'unknown');
  }

  _selectItem(value) {
    if (!Number.isFinite(value) || value === this._selectedValue) return;
    if (this.preview) {
      this._previewValue = value;
      return;
    }
    if (!this._canSelect) return;

    const entity = this.config.entity;
    const domain = entityDomain(entity);
    devLog('mo-navbar', 'Select value', entity, value);
    this.hass.callService(domain, 'set_value', { entity_id: entity, value });
  }

  _onKeydown(event, index) {
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const last = this.config.items.length - 1;
    const destination = event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : event.key === 'ArrowUp' ? (index - 1 + this.config.items.length) % this.config.items.length
      : (index + 1) % this.config.items.length;
    this.renderRoot.querySelector(`#mo-navbar-item-${destination}`)?.focus();
  }

  shouldUpdate(changedProperties) {
    if (
      changedProperties.has('config')
      || changedProperties.has('preview')
      || changedProperties.has('_previewValue')
    ) return true;
    if (!changedProperties.has('hass')) return true;

    const oldHass = changedProperties.get('hass');
    const entity = this.config?.entity;
    return !oldHass || !entity || oldHass.states[entity] !== this.hass?.states?.[entity];
  }

  render() {
    if (!this.config || !this.hass) return nothing;
    const selectedValue = this._selectedValue;
    const canSelect = this._canSelect;

    return html`
      <ha-card>
        <nav class="navbar" aria-label=${this.config.aria_label}>
          <ul class="navbar-list">
            ${this.config.items.map((item, index) => {
              const active = item.value === selectedValue;
              return html`
                <li class="navbar-row">
                  <button
                    id="mo-navbar-item-${index}"
                    class="navbar-item ${active ? 'active' : ''}"
                    type="button"
                    aria-pressed=${String(active)}
                    aria-current=${active ? 'page' : nothing}
                    ?disabled=${!canSelect}
                    @click=${() => this._selectItem(item.value)}
                    @keydown=${(event) => this._onKeydown(event, index)}
                  >
                    <ha-icon class="navbar-icon" .icon=${item.icon}></ha-icon>
                    <span class="navbar-label">
                      <span class="navbar-label-text">${item.text}</span>
                    </span>
                  </button>
                </li>
              `;
            })}
          </ul>
        </nav>
      </ha-card>
    `;
  }

  getCardSize() {
    return Math.max(1, this.config?.items?.length ?? 1);
  }

  getGridOptions() {
    return {
      columns: 4,
      rows: Math.max(1, this.config?.items?.length ?? 4),
      min_columns: 2,
      min_rows: 1,
    };
  }

  static getStubConfig(hass) {
    const entity = Object.keys(hass?.states ?? {}).find((entityId) =>
      WRITABLE_NUMERIC_DOMAINS.includes(entityDomain(entityId))
    );
    return {
      ...(entity ? { entity } : {}),
      items: [
        { text: 'Section 1', icon: 'mdi:numeric-1-circle-outline', value: 1 },
        { text: 'Section 2', icon: 'mdi:numeric-2-circle-outline', value: 2 },
      ],
    };
  }
}

if (!customElements.get('mo-navbar')) customElements.define('mo-navbar', MoNavbar);
