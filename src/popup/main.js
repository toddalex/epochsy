import {
  renderLive, renderConvert, renderBoundaries,
  renderDuration, renderInfo,
} from './ui.js';
import {
  startLive, stopLive, bindConvert,
  bindBoundaries, bindDuration, bindCopyButtons,
} from './events.js';

const MODES = [
  { id: 'live', label: 'Live' },
  { id: 'convert', label: 'Convert' },
  { id: 'bounds', label: 'Bounds' },
  { id: 'duration', label: 'Duration' },
  { id: 'info', label: 'Info' },
];

const renderers = {
  live: renderLive,
  convert: renderConvert,
  bounds: renderBoundaries,
  duration: renderDuration,
  info: renderInfo,
};

const binders = {
  live: startLive,
  convert: bindConvert,
  bounds: bindBoundaries,
  duration: bindDuration,
};

let activeMode = null;

function getStoredMode() {
  try {
    const m = localStorage.getItem('epochsy-mode');
    return MODES.some(mode => mode.id === m) ? m : 'convert';
  } catch {
    return 'convert';
  }
}

function storeMode(mode) {
  try { localStorage.setItem('epochsy-mode', mode); } catch { /* noop */ }
}

function switchMode(mode) {
  if (mode === activeMode) return;
  if (activeMode === 'live') stopLive();

  activeMode = mode;
  storeMode(mode);

  document.querySelectorAll('.tab').forEach(tab => {
    const isActive = tab.dataset.mode === mode;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });

  const content = document.getElementById('content');
  content.replaceChildren();
  const render = renderers[mode];
  if (render) content.appendChild(render());

  const bind = binders[mode];
  if (bind) bind();
}

function init() {
  const tabsEl = document.getElementById('tabs');

  MODES.forEach(({ id, label }) => {
    const btn = document.createElement('button');
    btn.className = 'tab';
    btn.textContent = label;
    btn.dataset.mode = id;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', 'false');
    btn.addEventListener('click', () => switchMode(id));
    tabsEl.appendChild(btn);
  });

  tabsEl.addEventListener('keydown', (e) => {
    const tabs = [...tabsEl.querySelectorAll('.tab')];
    const idx = tabs.indexOf(document.activeElement);
    if (idx === -1) return;

    let next = -1;
    if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;

    if (next >= 0) {
      e.preventDefault();
      tabs[next].focus();
      tabs[next].click();
    }
  });

  bindCopyButtons();
  switchMode(getStoredMode());
}

document.addEventListener('DOMContentLoaded', init);
