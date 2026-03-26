import { parseInput } from '../lib/parse.js';
import { getBoundaries } from '../lib/epoch.js';
import { breakdownSeconds, formatDuration } from '../lib/duration.js';
import {
  updateDateResult, clearDateResult, updateLive, setText,
  COPY_ICON, CHECK_ICON,
} from './ui.js';

let liveInterval = null;

function debounce(fn, ms = 120) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

/* ── Live clock ── */

export function startLive() {
  updateLive();
  liveInterval = setInterval(updateLive, 1000);
}

export function stopLive() {
  if (liveInterval) {
    clearInterval(liveInterval);
    liveInterval = null;
  }
}

/* ── Convert mode ── */

const TYPE_LABELS = {
  epoch_s: 'Detected: epoch (seconds)',
  epoch_ms: 'Detected: epoch (milliseconds)',
  date: 'Detected: date string',
};

export function bindConvert() {
  const input = document.getElementById('convert-input');
  const hint = document.getElementById('convert-hint');
  if (!input) return;

  const handle = debounce(() => {
    const parsed = parseInput(input.value);
    if (!parsed) {
      hint.textContent = '';
      hint.className = 'input-hint';
      clearDateResult('conv');
      return;
    }
    if (parsed.type === 'invalid') {
      hint.textContent = 'Invalid input';
      hint.className = 'input-hint error';
      clearDateResult('conv');
      return;
    }
    hint.textContent = TYPE_LABELS[parsed.type] || '';
    hint.className = 'input-hint detected';
    updateDateResult('conv', parsed.date);
  });

  input.addEventListener('input', handle);
  input.focus();
}

/* ── Boundaries mode ── */

function computeBounds() {
  const dateInput = document.getElementById('bounds-date');
  const periodSelect = document.getElementById('bounds-period');
  if (!dateInput || !periodSelect) return;

  const val = dateInput.value;
  if (!val) {
    clearDateResult('bd-start');
    clearDateResult('bd-end');
    return;
  }

  const parts = val.split('-').map(Number);
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  if (isNaN(date.getTime())) {
    clearDateResult('bd-start');
    clearDateResult('bd-end');
    return;
  }

  const bounds = getBoundaries(date);
  const period = periodSelect.value;
  updateDateResult('bd-start', bounds[period].start);
  updateDateResult('bd-end', bounds[period].end);
}

export function bindBoundaries() {
  const dateInput = document.getElementById('bounds-date');
  const periodSelect = document.getElementById('bounds-period');
  if (!dateInput || !periodSelect) return;

  dateInput.addEventListener('input', computeBounds);
  periodSelect.addEventListener('change', computeBounds);

  computeBounds();
}

/* ── Duration mode ── */

const DUR_FIELDS = ['years', 'months', 'days', 'hours', 'minutes', 'seconds'];

export function bindDuration() {
  const input = document.getElementById('duration-input');
  const hint = document.getElementById('duration-hint');
  if (!input) return;

  const clearAll = () => {
    DUR_FIELDS.forEach(f => setText(`dur-${f}`, null));
    setText('dur-formatted', null);
    DUR_FIELDS.forEach(f => {
      const node = document.getElementById(`dur-${f}`);
      if (node) node.classList.add('empty');
    });
  };

  const handle = debounce(() => {
    const val = input.value.trim();
    if (!val) {
      hint.textContent = '';
      hint.className = 'input-hint';
      clearAll();
      return;
    }
    const num = Number(val);
    if (isNaN(num) || !Number.isFinite(num)) {
      hint.textContent = 'Enter a valid number of seconds';
      hint.className = 'input-hint error';
      clearAll();
      return;
    }
    hint.textContent = '';
    hint.className = 'input-hint';

    const b = breakdownSeconds(num);
    for (const f of DUR_FIELDS) {
      const node = document.getElementById(`dur-${f}`);
      if (node) {
        node.textContent = String(b[f]);
        node.classList.remove('empty');
      }
    }
    setText('dur-formatted', formatDuration(b));
  });

  input.addEventListener('input', handle);
  input.focus();
}

/* ── Copy to clipboard (global delegation) ── */

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }
}

function showCopyFeedback(btn) {
  btn.innerHTML = CHECK_ICON;
  btn.classList.add('copied');
  setTimeout(() => {
    btn.innerHTML = COPY_ICON;
    btn.classList.remove('copied');
  }, 1200);
}

export function bindCopyButtons() {
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('.copy-btn');
    if (!btn) return;

    const targetId = btn.getAttribute('data-target');
    const target = document.getElementById(targetId);
    if (!target || target.classList.contains('empty')) return;

    const ok = await copyText(target.textContent);
    if (ok) showCopyFeedback(btn);
  });
}
