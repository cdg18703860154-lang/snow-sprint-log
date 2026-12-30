'use strict';

const el = id => document.getElementById(id);
const runs = [];
const form = el('record');
const assist = el('assist');
const time = el('time');

for (const car of cars) {
  const label = document.createElement('label');
  const button = document.createElement('input');
  button.type = 'radio';
  button.name = 'car';
  button.value = car;
  button.checked = car === cars[0];
  const span = document.createElement('span');
  span.textContent = car;
  label.append(button, span);
  el('cars').append(label);
}

function summary() {
  const car = form.elements.car.value;
  const name = tidy(assist.value);
  const stats = summarize(runs, car, name);
  el('setup').textContent = car + ' / ' + (name || 'Choose a setup');
  el('count').textContent = stats.finishes + ' / ' + stats.starts;
  el('restarts').textContent = stats.restarts;
  el('rate').textContent = stats.rate === null ? '—' : Number(stats.rate.toFixed(1)) + '%';
  el('best').textContent = showTime(stats.best);
  el('median').textContent = showTime(stats.median);
}

function refresh() {
  summary();
  el('undo').disabled = !runs.length;
  el('empty').hidden = !!runs.length;
  const setups = new Set();
  const list = el('runs');
  list.replaceChildren();
  el('setups').replaceChildren();
  runs.forEach((run, i) => {
    if (!setups.has(run.assist.toLowerCase())) {
      setups.add(run.assist.toLowerCase());
      const option = document.createElement('option');
      option.value = run.assist;
      el('setups').append(option);
    }
    const row = document.createElement('li');
    const label = document.createElement('button');
    label.type = 'button';
    label.textContent = run.car + ' / ' + run.assist;
    label.title = 'Show this setup';
    label.addEventListener('click', () => {
      form.elements.car.value = run.car;
      assist.value = run.assist;
      summary();
      el('message').textContent = 'Showing ' + label.textContent;
    });
    const number = document.createElement('span');
    number.textContent = '#' + (i + 1);
    const result = document.createElement('strong');
    result.textContent = run.time === null ? 'Restart' : showTime(run.time);
    row.append(number, label, result);
    list.prepend(row);
  });
}

function warn(input, text) {
  el('message').textContent = text;
  input.focus();
}

form.addEventListener('input', () => {
  el('message').textContent = '';
  summary();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const restart = event.submitter?.value === 'restart';
  const name = tidy(assist.value);
  if (!name) return warn(assist, 'Give this steering assist setting a label.');
  if (restart && time.value.trim()) return warn(time, 'Clear the finish time before logging a restart.');
  const ticks = readTime(time.value);
  if (!restart && ticks === null) return warn(time, 'Enter a positive time such as 1:52.37. Seconds must be 00–59.');
  runs.push({ car: form.elements.car.value, assist: name, time: ticks });
  time.value = '';
  assist.value = name;
  refresh();
  el('message').textContent = restart ? 'Restart recorded.' : 'Finish recorded at ' + showTime(ticks) + '.';
  time.focus();
});

el('undo').addEventListener('click', () => {
  const removed = runs.pop();
  if (!removed) return;
  refresh();
  el('message').textContent = 'Removed the last attempt for ' + removed.car + ' / ' + removed.assist + '.';
});

refresh();
