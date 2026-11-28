'use strict';
const tracks = JSON.parse(document.querySelector('#tracks').textContent);
const el = id => document.getElementById(id);
const pair = el('pair');
const starting = el('starting');
const names = ['Original', 'Chantless'];
const sizes = ['3.97 GiB', '1.69 GiB'];
// Each file contains 12 seconds of A, a one-second chime, then 12 seconds of B.
const clipLength = 12, secondStart = 13, total = 25;
let track, order = [0, 1], blind = false, finished = false, lastState = '';
let solo = null;

function label(slot) {
  return blind ? 'Clip ' + (slot === 0 ? 'A' : 'B') : names[order[slot]];
}
function render() {
  const time = pair.currentTime || 0;
  const slot = solo ?? (time >= secondStart ? 1 : 0);
  const phase = solo === null && time >= clipLength && time < secondStart ? 'switch' : slot;
  const limit = solo === null ? total : clipLength;
  const elapsed = Math.max(0, Math.min(limit, time - (solo === 1 ? secondStart : 0)));
  el('seek').max = limit;
  el('seek').value = elapsed;
  el('clock').textContent = '0:' + String(Math.floor(elapsed)).padStart(2, '0') + ' / 0:' + limit;
  const state = [phase, solo, blind, pair.paused, finished, order[0], time > 0].join('/');
  if (lastState === state) return;
  lastState = state;
  let status;
  if (solo !== null) {
    status = finished ? label(solo) + ' finished. Play ' + label(1 - solo) + ' to compare.'
      : (pair.paused ? 'Paused' : 'Now playing') + ' · ' + label(solo) + ' only';
  } else if (finished) {
    status = blind ? 'Both clips finished. Which model was smaller?' : 'You heard ' + label(0) + ', then ' + label(1) + '.';
  } else if (pair.paused && time === 0) {
    status = 'Choose either clip below. Play both to hear ' + label(0) + ', a chime, then ' + label(1) + '.';
  } else if (phase === 'switch') {
    status = 'Switching to ' + label(1) + '…';
  } else {
    status = (pair.paused ? 'Paused' : 'Now playing') + ' · ' + (slot + 1) + ' of 2 · ' + label(slot) + (slot === 0 ? ' → ' + label(1) + ' next' : '');
  }
  el('sequence').textContent = status;
  el('play').textContent = solo !== null ? '▶ Play both in order' : !pair.paused ? 'Ⅱ Pause comparison'
    : finished ? '↻ Replay both clips' : time > 0 ? '▶ Resume comparison' : '▶ Play both in order';
  document.querySelectorAll('.models button').forEach((button, i) => {
    const active = solo === i && !finished;
    const action = active ? (pair.paused ? 'Resume' : 'Pause') : 'Play';
    button.querySelector('b').textContent = (action === 'Pause' ? 'Ⅱ ' : '▶ ') + action + ' ' + label(i);
    button.querySelector('small').textContent = blind ? '12 seconds' : sizes[order[i]] + ' · 12s';
    button.setAttribute('aria-pressed', String(!pair.paused && !finished && phase === i));
  });
  el('guess').hidden = !blind;
  el('blind').textContent = blind ? 'Reveal the models' : 'Try it blind';
  el('third').hidden = blind;
}
function play() {
  starting.pause();
  finished = false;
  el('msg').textContent = '';
  pair.play().catch(error => {
    if (error.name !== 'AbortError') el('msg').textContent = 'Audio could not start. Tap Play to retry or open the full recordings.';
    render();
  });
}
function loadPair() {
  pair.pause();
  finished = false;
  solo = null;
  pair.src = 'pairs/' + track.id + '-' + order[0] + '.flac';
  pair.load();
  lastState = '';
  render();
}
function selectTrack(item, hideLabels) {
  track = item;
  blind = hideLabels;
  order = blind && Math.random() < .5 ? [1,0] : [0,1];
  starting.pause();
  starting.src = item.urls[2];
  el('third').open = false;
  el('title').textContent = item.title;
  el('number').textContent = 'Prompt ' + item.id + ' / 48';
  el('cue').textContent = item.id === 32 ? 'The prompt asks for no vocals. Listen for a voice.' : item.prompt;
  el('full').href = 'compare/#track-' + item.id;
  el('msg').textContent = '';
  loadPair();
}
el('play').onclick = () => {
  if (solo === null && !pair.paused) { pair.pause(); return; }
  if (solo !== null || finished || pair.ended) pair.currentTime = 0;
  solo = null;
  play();
};
el('seek').oninput = e => {
  finished = false;
  pair.currentTime = (solo === 1 ? secondStart : 0) + Number(e.target.value);
  render();
};
document.querySelectorAll('.models button').forEach((button, slot) => {
  button.onclick = () => {
    if (solo === slot && !finished && !pair.paused) { pair.pause(); return; }
    if (solo !== slot || finished || pair.ended) pair.currentTime = slot ? secondStart : 0;
    solo = slot;
    play();
    render();
  };
});
pair.ontimeupdate = () => {
  if (solo === 0 && !finished && !pair.seeking && pair.currentTime >= clipLength) {
    finished = true;
    pair.pause();
  }
  render();
};
pair.onended = () => { finished = true; render(); };
for (const event of ['loadedmetadata','seeked','playing','pause']) pair.addEventListener(event, render);
starting.onplay = () => pair.pause();
el('third').ontoggle = () => { if (!el('third').open) starting.pause(); };
function reveal(guess) {
  pair.pause();
  const verdict = guess === undefined ? '' : order[guess] === 1 ? 'You got it. ' : 'The other clip was the specialist. ';
  el('msg').textContent = verdict + 'Clip A was ' + names[order[0]] + ' (' + sizes[order[0]] + '). Clip B was ' + names[order[1]] + ' (' + sizes[order[1]] + ').';
  blind = false;
  render();
}
el('blind').onclick = () => blind ? reveal() : selectTrack(track, true);
document.querySelectorAll('[data-guess]').forEach(button => { button.onclick = () => reveal(Number(button.dataset.guess)); });
document.querySelectorAll('[data-pick]').forEach(button => button.onclick = () => {
  const pool = tracks.filter(t => t !== track && (button.dataset.pick === 'random' || t.outcome === button.dataset.pick));
  selectTrack(pool[Math.floor(Math.random()*pool.length)], blind);
  history.replaceState(null, '', '#track-' + track.id);
  document.querySelector('.deck').scrollIntoView({block:'center'});
  el('play').focus({preventScroll:true});
  play();
});
function fromLocation() {
  selectTrack(tracks.find(t => '#track-' + t.id === location.hash) || tracks.find(t => t.id === 32),
              new URLSearchParams(location.search).get('blind') === '1');
}
window.addEventListener('hashchange', fromLocation);
fromLocation();
