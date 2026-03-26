import { formatLocal, formatUTC, formatEpochSeconds, formatEpochMs } from '../lib/format.js';
import { now } from '../lib/epoch.js';

export const COPY_ICON = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
export const CHECK_ICON = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

const EMPTY = '\u2014';

function el(tag, attrs = {}, children = []) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'className') e.className = v;
    else if (k === 'textContent') e.textContent = v;
    else if (k === 'innerHTML') e.innerHTML = v;
    else e.setAttribute(k, v);
  }
  for (const child of Array.isArray(children) ? children : [children]) {
    if (typeof child === 'string') e.appendChild(document.createTextNode(child));
    else if (child) e.appendChild(child);
  }
  return e;
}

function outputRow(label, id) {
  const text = el('code', { className: 'result-text empty', id, textContent: EMPTY });
  const btn = el('button', {
    className: 'copy-btn',
    'data-target': id,
    title: 'Copy to clipboard',
    innerHTML: COPY_ICON,
  });
  return el('div', { className: 'result-row' }, [
    el('span', { className: 'result-label', textContent: label }),
    el('div', { className: 'result-value' }, [text, btn]),
  ]);
}

function resultCard(prefix) {
  return el('div', { className: 'results' }, [
    outputRow('Local', `${prefix}-local`),
    outputRow('UTC', `${prefix}-utc`),
    outputRow('Epoch (s)', `${prefix}-s`),
    outputRow('Epoch (ms)', `${prefix}-ms`),
  ]);
}

function resultGroup(titleText, prefix) {
  return el('div', { className: 'result-group' }, [
    el('div', { className: 'result-group-title', textContent: titleText }),
    resultCard(prefix),
  ]);
}

/* ── Mode renderers ── */

export function renderLive() {
  return el('div', { className: 'mode-panel' }, [
    el('div', { className: 'live-badge' }, [
      el('span', { className: 'pulse' }),
      el('span', { textContent: 'Live' }),
    ]),
    el('div', { className: 'results' }, [
      outputRow('Epoch (s)', 'live-s'),
      outputRow('Epoch (ms)', 'live-ms'),
      outputRow('Local', 'live-local'),
      outputRow('UTC', 'live-utc'),
    ]),
  ]);
}

export function renderConvert() {
  return el('div', { className: 'mode-panel' }, [
    el('div', { className: 'input-group' }, [
      el('input', {
        type: 'text',
        id: 'convert-input',
        className: 'input',
        placeholder: '1700000000 or 2024-01-15T10:30:00Z',
        autocomplete: 'off',
        spellcheck: 'false',
      }),
      el('div', { className: 'input-hint', id: 'convert-hint' }),
    ]),
    resultCard('conv'),
  ]);
}

export function renderBoundaries() {
  const today = new Date().toISOString().slice(0, 10);

  const select = el('select', { id: 'bounds-period', className: 'select' });
  for (const [val, label] of [['day', 'Day'], ['month', 'Month'], ['year', 'Year']]) {
    select.appendChild(el('option', { value: val, textContent: label }));
  }

  return el('div', { className: 'mode-panel' }, [
    el('div', { className: 'bounds-controls' }, [
      el('div', { className: 'input-group bounds-date-group' }, [
        el('label', { className: 'input-label', textContent: 'Date', for: 'bounds-date' }),
        el('input', {
          type: 'date',
          id: 'bounds-date',
          className: 'input',
          value: today,
        }),
      ]),
      el('div', { className: 'input-group bounds-period-group' }, [
        el('label', { className: 'input-label', textContent: 'Period', for: 'bounds-period' }),
        select,
      ]),
    ]),
    resultGroup('Start', 'bd-start'),
    resultGroup('End', 'bd-end'),
  ]);
}

export function renderDuration() {
  const fields = ['Years', 'Months', 'Days', 'Hours', 'Minutes', 'Seconds'];

  const grid = el('div', { className: 'duration-grid' });
  for (const f of fields) {
    const id = `dur-${f.toLowerCase()}`;
    grid.appendChild(el('div', { className: 'duration-cell' }, [
      el('span', { className: 'duration-cell-label', textContent: f }),
      el('span', { className: 'duration-cell-value empty', id, textContent: EMPTY }),
    ]));
  }

  return el('div', { className: 'mode-panel' }, [
    el('div', { className: 'input-group' }, [
      el('input', {
        type: 'text',
        id: 'duration-input',
        className: 'input',
        placeholder: 'e.g. 86400, 31536000',
        autocomplete: 'off',
        spellcheck: 'false',
      }),
      el('div', { className: 'input-hint', id: 'duration-hint' }),
    ]),
    grid,
    el('div', { className: 'results' }, [
      outputRow('Formatted', 'dur-formatted'),
    ]),
    el('p', { className: 'note', textContent: 'Assumes: 1 year = 365 days, 1 month = 30 days' }),
  ]);
}

export function renderInfo() {
  function p(text) { return el('p', { textContent: text }); }
  function h3(text) { return el('h3', { textContent: text }); }
  function li(text) { return el('li', { textContent: text }); }
  function code(text) { return el('code', { textContent: text }); }
  function strong(text) { return el('strong', { textContent: text }); }
  function link(href, text) {
    return el('a', { href, target: '_blank', rel: 'noopener noreferrer', textContent: text });
  }
  function para(...nodes) {
    const e = document.createElement('p');
    for (const n of nodes) {
      if (typeof n === 'string') e.appendChild(document.createTextNode(n));
      else e.appendChild(n);
    }
    return e;
  }

  return el('div', { className: 'mode-panel info-panel' }, [
    el('h2', { textContent: 'What is Epoch Time?' }),
    para('Unix epoch time (POSIX time) counts the number of seconds elapsed since ',
      strong('January 1, 1970, 00:00:00 UTC'), ' \u2014 the Unix epoch.'),

    h3('Seconds vs Milliseconds'),
    para(strong('Seconds'), ' (10 digits, e.g. ', code('1700000000'),
      ') \u2014 used by Unix, Python, PHP, Ruby, and most server-side APIs.'),
    para(strong('Milliseconds'), ' (13 digits, e.g. ', code('1700000000000'),
      ') \u2014 used by JavaScript (', code('Date.now()'), '), Java, and many frontend APIs.'),

    h3('Why Use It?'),
    el('ul', {}, [
      li('Timezone-independent (always UTC-based)'),
      li('Easy to store, sort, and compare'),
      li('No formatting ambiguity'),
      li('Language and platform agnostic'),
    ]),

    h3('Learn More'),
    el('ul', {}, [
      el('li', {}, [link('https://en.wikipedia.org/wiki/Unix_time', 'Wikipedia: Unix Time')]),
      el('li', {}, [link('https://www.epochconverter.com/', 'epochconverter.com')]),
      el('li', {}, [link('https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date', 'MDN: JavaScript Date')]),
    ]),
  ]);
}

/* ── Update helpers ── */

export function setText(id, value) {
  const node = document.getElementById(id);
  if (!node) return;
  const empty = !value || value === EMPTY;
  node.textContent = empty ? EMPTY : value;
  node.classList.toggle('empty', empty);
}

export function updateDateResult(prefix, date) {
  setText(`${prefix}-local`, formatLocal(date));
  setText(`${prefix}-utc`, formatUTC(date));
  setText(`${prefix}-s`, formatEpochSeconds(date));
  setText(`${prefix}-ms`, formatEpochMs(date));
}

export function clearDateResult(prefix) {
  setText(`${prefix}-local`, null);
  setText(`${prefix}-utc`, null);
  setText(`${prefix}-s`, null);
  setText(`${prefix}-ms`, null);
}

export function updateLive() {
  const { date } = now();
  setText('live-s', formatEpochSeconds(date));
  setText('live-ms', formatEpochMs(date));
  setText('live-local', formatLocal(date));
  setText('live-utc', formatUTC(date));
}
