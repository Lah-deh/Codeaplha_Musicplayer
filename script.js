const songs = [
  {
    title: "My God",
    artist: "BBO",
    src: "audio/BBO-My-God-(CeeNaija.com).mp3"
  },
  {
    title: "E ti to bi",
    artist: "EmmaOMG",
    src: "audio/EmmaOMG_-_E_Ti_Tobi_To_CeeNaija.com_ (1).mp3"
  },
  {
    title: "Orisun",
    artist: "Paul Tomisin",
    src: "audio/Paul_Tomisin_-_Orisun_CeeNaija.com_.mp3"
  },
  {
    title: "You reign forever",
    artist: "Theophilus Sunday",
    src: "audio/Theophilus_Sunday_Esther_Oji_-_You_Reign_Forever_CeeNaija.com_.mp3"
  }
];

let currentIndex = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current");
const durationEl = document.getElementById("duration");
const playBtn = document.getElementById("play");
const volume = document.getElementById("volume");
const playlistItems = document.querySelectorAll("#playlist li");

function loadSong(index) {
  const song = songs[index];
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;

  playlistItems.forEach(li => li.classList.remove("active"));
  playlistItems[index].classList.add("active");
}

loadSong(currentIndex);
audio.play();

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = "⏸";
  } else {
    audio.pause();
    playBtn.textContent = "▶";
  }
});

document.getElementById("next").onclick = () => {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
  audio.play();
};

document.getElementById("prev").onclick = () => {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  audio.play();
};

audio.addEventListener("timeupdate", () => {
  const percent = (audio.currentTime / audio.duration) * 100 || 0;
  progress.style.width = percent + "%";

  currentTimeEl.textContent = formatTime(audio.currentTime);
  durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("ended", () => {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
  audio.play();
});

volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

playlistItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    currentIndex = index;
    loadSong(index);
    audio.play();
  });
});

function formatTime(time) {
  if (isNaN(time)) return "0:00";
  const min = Math.floor(time / 60);
  const sec = Math.floor(time % 60).toString().padStart(2, "0");
  return `${min}:${sec}`;
}
