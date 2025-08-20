
const songs = [
  { file: "./music/music1.mp3", title: "Mirbek Atabekov - Ыр 1", duration: "3:45", video: "./videos/video1.mp4" },
  { file: "./music/music2.mp3", title: "Mirbek Atabekov - Ыр 2", duration: "4:12", video: "./videos/video2.mp4" },
  { file: "./music/music3.mp3", title: "Mirbek Atabekov - Ыр 3", duration: "3:30", video: "./videos/video3.mp4" },
  { file: "./music/music4.mp3", title: "Mirbek Atabekov - Ыр 4", duration: "2:58", video: "./videos/video4.mp4" },
  { file: "./music/music5.mp3", title: "Mirbek Atabekov - Ыр 5", duration: "3:48", video: "./videos/video5.mp4" },
  { file: "./music/music6.mp3", title: "Mirbek Atabekov - Ыр 6", duration: "3:48", video: "./videos/video6.mp4" }
];


const songBlocks = document.querySelectorAll(".div-muz");
const controls = document.querySelector(".controls");
const bgVideo = document.getElementById("bg-video");
const musicList = document.querySelector(".box-div");
const playerContainer = document.querySelector(".player-container");
const toggleBtn = document.getElementById("toggle-ui-btn");


const audio = new Audio();
let currentSong = null;
let isPlaying = false;


const playerBar = document.createElement("div");
playerBar.className = "player-bar";
playerBar.innerHTML = `
  <div class="player-row">
    <span class="time current">0:00</span>
    <input class="progress" type="range" min="0" max="100" value="0" />
    <span class="time duration">0:00</span>
  </div>
  <div class="player-row right">
    <button class="mute-btn" title="Mute/Unmute">🔊</button>
    <input class="volume" type="range" min="0" max="1" step="0.01" value="1" />
  </div>
`;
controls.after(playerBar);

const progressEl = playerBar.querySelector(".progress");
const currentEl  = playerBar.querySelector(".current");
const durationEl = playerBar.querySelector(".duration");
const muteBtn    = playerBar.querySelector(".mute-btn");
const volumeEl   = playerBar.querySelector(".volume");


function formatTime(sec) {
  if (isNaN(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  let s = Math.floor(sec % 60);
  if (s < 10) s = "0" + s;
  return `${m}:${s}`;
}
function highlightActive(index) {
  songBlocks.forEach(b => b.classList.remove("active"));
  if (songBlocks[index]) songBlocks[index].classList.add("active");
}


function playSong(index) {
  currentSong = index;
  audio.src = songs[index].file;
  audio.play().catch(() => {});
  isPlaying = true;
  highlightActive(index);

  if (songs[index].video) {
    bgVideo.src = songs[index].video;
    bgVideo.play().catch(() => {});
  }
}

function playPause() {
  if (currentSong === null) {
    playSong(0);
    return;
  }
  if (isPlaying) {
    audio.pause();
    bgVideo.pause();
    isPlaying = false;
  } else {
    audio.play();
    bgVideo.play();
    isPlaying = true;
  }
}

function nextSong() {
  if (currentSong === null) return playSong(0);
  currentSong = (currentSong + 1) % songs.length;
  playSong(currentSong);
}
function prevSong() {
  if (currentSong === null) return playSong(0);
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  playSong(currentSong);
}
function muteSong() {
  audio.muted = !audio.muted;
  muteBtn.textContent = audio.muted ? "🔇" : "🔊";
}


audio.addEventListener("timeupdate", () => {
  progressEl.value = (audio.currentTime / audio.duration) * 100 || 0;
  currentEl.textContent = formatTime(audio.currentTime);
  durationEl.textContent = formatTime(audio.duration);
});
audio.addEventListener("ended", nextSong);


progressEl.addEventListener("input", () => {
  if (!isNaN(audio.duration)) {
    audio.currentTime = (progressEl.value / 100) * audio.duration;
  }
});
muteBtn.addEventListener("click", muteSong);
volumeEl.addEventListener("input", () => {
  audio.volume = Number(volumeEl.value);
  if (audio.volume === 0 && !audio.muted) {
    audio.muted = true; muteBtn.textContent = "🔇";
  } else if (audio.volume > 0 && audio.muted) {
    audio.muted = false; muteBtn.textContent = "🔊";
  }
});


songBlocks.forEach((block, index) => {
  block.style.position = "relative";
  block.addEventListener("click", () => playSong(index));
  const badge = document.createElement("span");
  badge.className = "playing-badge";
  badge.textContent = " ";
  block.appendChild(badge);
});


window.playPause = playPause;
window.nextSong  = nextSong;
window.prevSong  = prevSong;
window.muteSong  = muteSong;




bgVideo.addEventListener("play", () => {
  musicList.classList.add("hidden");
  playerContainer.classList.add("hidden");
  toggleBtn.style.display = "block"; 
});


bgVideo.addEventListener("pause", () => {
  musicList.classList.remove("hidden");
  playerContainer.classList.remove("hidden");
  toggleBtn.style.display = "none"; 
});


toggleBtn.addEventListener("click", () => {
  musicList.classList.toggle("hidden");
  playerContainer.classList.toggle("hidden");
});
