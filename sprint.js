'use strict';

const cars = ['E34', 'E30', 'E46', 'E92', 'E36'];

// Hundredths are the smallest unit on the Sprint clock.
function readTime(value) {
  const match = /^(\d{1,3}):([0-5]\d)(?:[.,](\d{1,2}))?$/.exec(value.trim());
  if (!match) return null;
  const ticks = (Number(match[1]) * 60 + Number(match[2])) * 100
    + Number((match[3] || '').padEnd(2, '0'));
  return ticks || null;
}

function showTime(ticks) {
  if (ticks === null) return '—';
  const ms = ticks * 10;
  const minutes = Math.floor(ms / 60000);
  const seconds = String(Math.floor(ms / 1000) % 60).padStart(2, '0');
  // With an even sample, a median can fall halfway between two hundredths.
  const fraction = String(ms % 1000).padStart(3, '0').replace(/0$/, '');
  return minutes + ':' + seconds + '.' + fraction;
}

function tidy(value) {
  return value.trim().replace(/\s+/g, ' ');
}

function summarize(runs, car, assist) {
  const key = tidy(assist).toLowerCase();
  const selected = runs.filter(run => run.car === car && tidy(run.assist).toLowerCase() === key);
  const times = selected.map(run => run.time).filter(t => t !== null).sort((a, b) => a - b);
  const n = times.length;
  const starts = selected.length;
  return {
    starts, finishes: n, restarts: starts - n,
    rate: starts ? 100 * n / starts : null,
    best: n ? times[0] : null,
    median: n ? (times[Math.floor((n - 1) / 2)] + times[Math.floor(n / 2)]) / 2 : null
  };
}

if (typeof module !== 'undefined') module.exports = { cars, readTime, showTime, tidy, summarize };
