const audio = document.getElementById("audio");
const title = document.getElementById("song-title");
const artist = document.getElementById("song-artist");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeControl = document.getElementById("volume");
const playlistEl = document.getElementById("playlist");

const songs = [
    { name: "song1.mp3", title: "Dream Night", artist: "Artist One" },
    { name: "song2.mp3", title: "Silent Wave", artist: "Artist Two" },
    { name: "song3.mp3", title: "Lost Stars", artist: "Artist Three" }
];

let songIndex = 0;
let isPlaying = false;

/* Load Song */
function loadSong(song) {
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = `music/${song.name}`;
    updatePlaylist();
}

/* Play / Pause */
function playPause() {
    isPlaying ? audio.pause() : audio.play();
    isPlaying = !isPlaying;
}

/* Next & Prev */
function nextSong() {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songs[songIndex]);
    audio.play();
    isPlaying = true;
}

function prevSong() {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songs[songIndex]);
    audio.play();
    isPlaying = true;
}

/* Progress Update */
audio.addEventListener("timeupdate", () => {
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = percent + "%";

    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
});

/* Seek */
progressContainer.addEventListener("click", e => {
    const width = progressContainer.clientWidth;
    audio.currentTime = (e.offsetX / width) * audio.duration;
});

/* Volume */
volumeControl.addEventListener("input", e => {
    audio.volume = e.target.value;
});

/* Autoplay */
audio.addEventListener("ended", nextSong);

/* Playlist */
function updatePlaylist() {
    playlistEl.innerHTML = "";
    songs.forEach((song, index) => {
        const li = document.createElement("li");
        li.textContent = song.title;
        if (index === songIndex) li.classList.add("active");
        li.onclick = () => {
            songIndex = index;
            loadSong(songs[songIndex]);
            audio.play();
            isPlaying = true;
        };
        playlistEl.appendChild(li);
    });
}

/* Time format */
function formatTime(time) {
    if (isNaN(time)) return "0:00";
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60).toString().padStart(2, "0");
    return `${min}:${sec}`;
}

/* Init */
loadSong(songs[songIndex]);
audio.volume = 0.5;
