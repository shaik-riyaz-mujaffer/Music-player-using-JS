const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const progressContainer = document.getElementById('progress-container');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volume-slider');

const playlist = [
    { title: 'The First Song', artist: 'Artist One', src: 'song1.mp3' },
    { title: 'Second Track', artist: 'Artist Two', src: 'song2.mp3' },
    { title: 'The Final Jam', artist: 'Artist Three', src: 'song3.mp3' }
];

let songIndex = 0;
let isPlaying = false;


function loadSong(song) {
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;
}


function playSong() {
    isPlaying = true;
    playBtn.textContent = '⏸';
    audio.play();
}

function pauseSong() {
    isPlaying = false;
    playBtn.textContent = '▶';
    audio.pause();
}

playBtn.addEventListener('click', () => {
    isPlaying ? pauseSong() : playSong();
});


function prevSong() {
    songIndex--;
    if (songIndex < 0) {
        songIndex = playlist.length - 1;
    }
    loadSong(playlist[songIndex]);
    playSong();
}

function nextSong() {
    songIndex++;
    if (songIndex > playlist.length - 1) {
        songIndex = 0;
    }
    loadSong(playlist[songIndex]);
    playSong();
}

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);
audio.addEventListener('ended', nextSong); 


function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;

    const formatTime = (time) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60).toString().padStart(2, '0');
        return `${minutes}:${seconds}`;
    };

    currentTimeEl.textContent = formatTime(currentTime);
    
   
    if (duration) {
        durationEl.textContent = formatTime(duration);
    }
}

audio.addEventListener('timeupdate', updateProgress);


function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX / width) * duration;
}

progressContainer.addEventListener('click', setProgress);

volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value;
});

loadSong(playlist[songIndex]);
audio.volume = volumeSlider.value; 