const tracks = JSON.parse(document.getElementById('playlist').textContent);
const byId = id => document.getElementById(id);
const radio = byId('radio');
const seek = byId('seek');
const volume = byId('volume');
const tune = byId('tune');
let index = 0;
let revision = 0;

function clock(seconds) {
  const whole = Math.floor(seconds);
  return Math.floor(whole / 60) + ':' + String(whole % 60).padStart(2, '0');
}

function updateTime() {
  const duration = Number.isFinite(radio.duration) ? radio.duration : tracks[index].seconds;
  seek.max = duration;
  seek.value = radio.currentTime;
  seek.setAttribute('aria-valuetext', clock(radio.currentTime) + ' of ' + clock(Math.round(duration)));
  byId('elapsed').textContent = clock(radio.currentTime);
  byId('duration').textContent = clock(Math.round(duration));
}

function updatePlayback() {
  const active = !radio.paused && !radio.ended && !radio.error;
  document.body.classList.toggle('playing', active);
  byId('play-label').textContent = active ? 'Pause radio' : 'Play radio';
}

function playbackError() {
  updatePlayback();
  byId('error').textContent = 'This track couldn’t play. Press play to retry or choose another track.';
}

async function play() {
  const current = revision;
  byId('error').textContent = '';
  if (radio.error) radio.load();
  try {
    await radio.play();
  } catch (error) {
    if (current === revision && error.name !== 'AbortError') playbackError();
  }
}

function selectTrack(position, start) {
  revision++;
  index = position;
  const track = tracks[index];
  radio.src = track.url;
  radio.load();
  tune.value = index;
  byId('track-name').textContent = track.title;
  const counter = String(index + 1).padStart(2, '0') + ' / ' + String(tracks.length).padStart(2, '0');
  byId('counter').textContent = byId('side').textContent = counter;
  byId('counter').setAttribute('aria-label', 'Track ' + (index + 1) + ' of ' + tracks.length);
  byId('error').textContent = '';
  updateTime();
  updatePlayback();
  if (start) play();
}

function nextTrack() {
  selectTrack((index + 1) % tracks.length, true);
}

tracks.forEach((track, position) => tune.add(new Option(track.title, position)));
tune.addEventListener('change', () => selectTrack(Number(tune.value), true));
byId('play').addEventListener('click', () => radio.paused || radio.error ? play() : radio.pause());
byId('next').addEventListener('click', nextTrack);
radio.addEventListener('ended', nextTrack);
radio.addEventListener('error', playbackError);
for (const event of ['play', 'pause', 'playing']) radio.addEventListener(event, updatePlayback);
for (const event of ['timeupdate', 'loadedmetadata', 'durationchange']) radio.addEventListener(event, updateTime);
seek.addEventListener('input', () => {
  if (Number.isFinite(radio.duration)) radio.currentTime = Number(seek.value);
});
volume.addEventListener('input', () => {
  radio.volume = Number(volume.value);
  radio.muted = radio.volume === 0;
});
byId('mute').addEventListener('click', () => {
  if (!radio.volume) {
    radio.volume = 0.5;
    radio.muted = false;
  } else {
    radio.muted = !radio.muted;
  }
});
radio.addEventListener('volumechange', () => {
  const silent = radio.muted || radio.volume === 0;
  const action = silent ? 'Unmute radio' : 'Mute radio';
  byId('mute').setAttribute('aria-label', action);
  byId('mute').title = action;
  byId('sound-waves').textContent = silent ? '×' : '))';
  volume.value = radio.muted ? 0 : radio.volume;
});
selectTrack(0, false);
