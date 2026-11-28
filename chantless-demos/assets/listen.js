'use strict';
const tracks = JSON.parse(document.querySelector('#tracks').textContent);
const el = id => document.getElementById(id);
const names = ['Original', 'Chantless', 'Starting model'];
const sizes = ['3.97 GiB', '1.69 GiB', '1.89 GiB'];
const start = 5, length = 12;
let track, players = [], arm = 0, blindOrder = null, thirdVisible = false;
let offset = 0, playing = false, revision = 0;

function position() {
  const player = players[arm];
  return player && !player.paused && !player.seeking && player.currentTime >= start
    ? Math.min(length, player.currentTime - start) : offset;
}
function controls() {
  const shown = blindOrder || (thirdVisible ? [0, 1, 2] : [0, 1]);
  document.querySelector('.models').replaceChildren(...shown.map((index, i) => {
    const button = document.createElement('button');
    const label = document.createElement('b'), detail = document.createElement('small');
    label.textContent = blindOrder ? 'Clip ' + (i ? 'B' : 'A') : names[index];
    detail.textContent = blindOrder ? 'Identity hidden' : sizes[index];
    button.append(label, detail);
    button.setAttribute('aria-pressed', String(index === arm));
    button.onclick = () => { switchArm(index); document.querySelector('.models [aria-pressed="true"]').focus({preventScroll:true}); };
    return button;
  }));
  el('guess').hidden = !blindOrder;
  el('blind').textContent = blindOrder ? 'Reveal the models' : 'Try it blind';
  el('third').hidden = !!blindOrder || thirdVisible;
}
function display() {
  const t = position();
  el('seek').value = t;
  el('clock').textContent = '0:' + String(Math.floor(t)).padStart(2, '0') + ' / 0:12';
  el('play').textContent = playing ? 'Ⅱ Pause' : t >= length ? '↻ Replay comparison' : '▶ Play comparison';
}
function pause() {
  offset = position();
  revision++;
  players.forEach(p => p.pause());
  playing = false;
  display();
}
function play() {
  const p = players[arm], token = ++revision;
  if (offset >= length - 0.05) offset = 0;
  const target = start + offset;
  p.currentTime = target;
  playing = true;
  el('msg').textContent = '';
  display();
  p.play().catch(() => {
    if (revision !== token) return;
    pause();
    el('msg').textContent = 'Audio could not start. Tap Play to retry or open the full recording.';
  });
}
function switchArm(index) {
  if (index === arm) return;
  const resume = playing;
  pause();
  arm = index;
  controls();
  if (resume) play();
}
function loadTrack(item) {
  pause();
  players.forEach(p => { p.removeAttribute('src'); p.load(); });
  track = item;
  players = item.urls.map((url, i) => {
    const audio = new Audio();
    audio.preload = i === 2 ? 'none' : 'metadata';
    audio.src = url;
    audio.ontimeupdate = () => {
      if (players[arm] !== audio || !playing || audio.seeking) return;
      if (audio.currentTime >= start + length) { pause(); offset = length; }
      display();
    };
    audio.onended = () => { if (players[arm] === audio) { pause(); offset = length; display(); } };
    return audio;
  });
  arm = 0; offset = 0; blindOrder = null; thirdVisible = false;
  el('title').textContent = item.title;
  el('number').textContent = 'Prompt ' + item.id + ' / 48';
  el('cue').textContent = item.id === 32 ? 'The prompt asks for no vocals. Listen for a voice.' : item.prompt;
  el('full').href = 'compare/#track-' + item.id;
  el('msg').textContent = '';
  controls(); display();
}
el('play').onclick = () => playing ? pause() : play();
el('seek').oninput = e => {
  offset = Number(e.target.value);
  players[arm].currentTime = start + offset;
  display();
};
el('third').onclick = () => { thirdVisible = true; switchArm(2); };
function toggleBlind(guess) {
  pause(); offset = 0;
  if (blindOrder) {
    const verdict = guess === undefined ? '' : blindOrder[guess] === 1 ? 'You got it. ' : 'The other clip was the specialist. ';
    el('msg').textContent = verdict + 'Clip A was ' + names[blindOrder[0]] + ' (' + sizes[blindOrder[0]] + '). Clip B was ' + names[blindOrder[1]] + ' (' + sizes[blindOrder[1]] + ').';
    blindOrder = null;
  } else {
    blindOrder = Math.random() < .5 ? [1,0] : [0,1];
    arm = blindOrder[0]; thirdVisible = false; el('msg').textContent = '';
  }
  controls(); display();
}
el('blind').onclick = () => toggleBlind();
document.querySelectorAll('[data-guess]').forEach(button => {
  button.onclick = () => toggleBlind(Number(button.dataset.guess));
});
document.querySelectorAll('[data-pick]').forEach(button => button.onclick = () => {
  const pool = tracks.filter(t => t !== track && (button.dataset.pick === 'random' || t.outcome === button.dataset.pick));
  loadTrack(pool[Math.floor(Math.random()*pool.length)]);
  history.replaceState(null, '', '#track-' + track.id);
  document.querySelector('.deck').scrollIntoView({block:'center'});
  el('play').focus({preventScroll:true});
  play();
});
function fromLocation() {
  loadTrack(tracks.find(t => '#track-' + t.id === location.hash) || tracks.find(t => t.id === 32));
  if (new URLSearchParams(location.search).get('blind') === '1') toggleBlind();
}
window.addEventListener('hashchange', fromLocation);
fromLocation();
