'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { cars, readTime, showTime, summarize } = require('./sprint.js');

test('all five cars appear in menu order', () => {
  assert.deepEqual(cars, ['E34', 'E30', 'E46', 'E92', 'E36']);
});

test('parse exact clock ticks and accept comma decimal separators', () => {
  for (const [text, ticks] of [[' 0:00.01 ', 1], ['1:00', 6000], ['01:10,5', 7050],
    ['1:52.37', 11237], ['999:59.99', 5999999]]) {
    assert.equal(readTime(text), ticks);
    assert.equal(readTime(showTime(ticks)), ticks);
  }
});

test('reject zero, negative, malformed and out-of-range entries', () => {
  for (const text of ['', '0:00.00', '1:60', '-1:02', '1:0', '1:05.333', '2:00.',
    '1:32text', '2:30:50', '1000:00', '1e2', '0:11.-2']) {
    assert.equal(readTime(text), null, text);
  }
});

test('no starts differs from an all-restart set', () => {
  assert.deepEqual(summarize([], 'E34', 'Low'), {
    starts: 0, finishes: 0, restarts: 0, rate: null, best: null, median: null
  });
  const one = [{ car: 'E34', assist: 'Low', time: null }];
  assert.deepEqual(summarize(one, 'E34', 'Low'), {
    starts: 1, finishes: 0, restarts: 1, rate: 0, best: null, median: null
  });
  assert.equal(showTime(null), '—');
});

test('separate cars and settings, count restarts only in starts', () => {
  const runs = [11200, null, 11000, 11500].map(time => ({ car: 'E34', assist: 'Low assist', time }));
  runs.push({car: 'E30', assist: 'Low assist', time: 10000}, {car: 'E34', assist: 'High', time: 9000});
  const stats = summarize(runs, 'E34', ' LOW    assist ');
  assert.deepEqual(stats, {starts: 4, finishes: 3, restarts: 1, rate: 75, best: 11000, median: 11200});
  assert.equal(summarize(runs, 'E30', 'Low assist').best, 10000);
  assert.equal(summarize(runs, 'E34', 'High').median, 9000);
  assert.equal(runs[0].time, 11200);
});

test('even median preserves half a tick and handles minute rollover', () => {
  const runs = [6000, 5999].map(time => ({ car: 'E92', assist: 'B', time }));
  assert.equal(showTime(summarize(runs, 'E92', 'B').median), '0:59.995');
  assert.equal(showTime(6000), '1:00.00');
});
