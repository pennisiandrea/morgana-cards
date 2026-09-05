import './cards/mo-control/card.js';
import './cards/mo-grid/card.js';
import './cards/mo-text/card.js';
import './cards/mo-tabs/card.js';
import './cards/mo-window/card.js';
import './cards/mo-camera/card.js';
import './cards/mo-picture/card.js';
import './cards/mo-navbar/card.js';
import './cards/mo-graph/card.js';
import './modules/sections-background.js';

window.customCards = window.customCards || [];

if (!window.customCards.some(
  card => card.type === 'mo-control-card'
)) {
  window.customCards.push({
    type: 'mo-control-card',
    name: 'Morgana Control',
    description: 'Configurable interactive control.',
    preview: true,
  });
}

if (!window.customCards.some(
  card => card.type === 'mo-grid'
)) {
  window.customCards.push({
    type: 'mo-grid',
    name: 'Morgana Grid',
    description: 'Transparent CSS Grid container for Lovelace cards.',
    preview: true,
  });
}

if (!window.customCards.some(
  card => card.type === 'mo-text'
)) {
  window.customCards.push({
    type: 'mo-text',
    name: 'Morgana Text',
    description: 'Text, icon, and entity state display.',
    preview: true,
  });
}

if (!window.customCards.some(
  card => card.type === 'mo-tabs'
)) {
  window.customCards.push({
    type: 'mo-tabs',
    name: 'Morgana Tabs',
    description: 'Tabbed container for Lovelace cards.',
    preview: true,
  });
}

if (!window.customCards.some(
  card => card.type === 'mo-window'
)) {
  window.customCards.push({
    type: 'mo-window',
    name: 'Morgana Window',
    description: 'Styled single-card container with a dashboard header.',
    preview: true,
  });
}

if (!window.customCards.some(
  card => card.type === 'mo-camera'
)) {
  window.customCards.push({
    type: 'mo-camera',
    name: 'Morgana Camera',
    description: 'Live camera stream with fullscreen viewing.',
    preview: true,
  });
}

if (!window.customCards.some(
  card => card.type === 'mo-picture'
)) {
  window.customCards.push({
    type: 'mo-picture',
    name: 'Morgana Picture',
    description: 'Transparent image-entity viewer.',
    preview: true,
  });
}

if (!window.customCards.some(
  card => card.type === 'mo-navbar'
)) {
  window.customCards.push({
    type: 'mo-navbar',
    name: 'Morgana Navbar',
    description: 'Vertical navigation menu driven by a numeric entity.',
    preview: true,
  });
}

if (!window.customCards.some(
  card => card.type === 'mo-graph'
)) {
  window.customCards.push({
    type: 'mo-graph',
    name: 'Morgana Graph',
    description: 'Interactive time-series graph with one or two fixed axes.',
    preview: true,
  });
}
