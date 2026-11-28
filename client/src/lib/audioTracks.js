export const MUSIC_TRACKS = [
  { id: "none", name: "No music", url: "", desc: "Silence" },
  {
    id: "feliz-navidad-piano",
    name: "Feliz Navidad Piano",
    url: "/music/feliz-navidad-piano.mp3",
    desc: "Ambient Christmas piano",
  },
  {
    id: "o-holy-night-piano",
    name: "O Holy Night",
    url: "/music/o-holy-night-piano.mp3",
    desc: "Peaceful Christmas piano",
  },
  {
    id: "blue-christmas-piano",
    name: "Blue Christmas",
    url: "/music/blue-christmas-piano.mp3",
    desc: "Cozy jazz Christmas piano",
  },
  {
    id: "christmas-jazz",
    name: "Christmas Jazz",
    url: "/music/christmas-jazz.mp3",
    desc: "Warm holiday jazz",
  },
  {
    id: "christmas-carol",
    name: "Christmas Carol",
    url: "/music/christmas-carol.mp3",
    desc: "Festive holiday melody",
  },
  {
    id: "with-a-smile",
    name: "With a Smile",
    url: "/music/with-a-smile.mp3",
    desc: "Acoustic & comforting",
  },
  {
    id: "happy-birthday",
    name: "Happy Birthday",
    url: "/music/happy-birthday-guitar.mp3",
    desc: "Acoustic guitar version",
  },
];

let globalAudio = null;
let currentTrackId = "none";
let isMutedState = false;
let playPromise = null;

export function getAudioInstance() {
  if (typeof window === "undefined") return null;
  if (!globalAudio) {
    globalAudio = new Audio();
    globalAudio.loop = true;
    globalAudio.preload = "auto";
  }
  return globalAudio;
}

export function playTrack(trackId) {
  if (trackId === "none" || !trackId) {
    stopTrack();
    return;
  }

  const track = MUSIC_TRACKS.find((t) => t.id === trackId);
  if (!track || !track.url) return;

  const audio = getAudioInstance();
  if (!audio) return;

  if (currentTrackId !== trackId || !audio.src) {
    audio.src = track.url;
    currentTrackId = trackId;
    audio.onerror = () => {
      // Fallback to guaranteed local piano MP3 if remote CDN fails or format is unsupported
      if (track.url.startsWith("http")) {
        audio.onerror = null;
        audio.src = "/music/piano.mp3";
        audio.play().catch(() => {});
      }
    };
  }

  audio.muted = isMutedState;

  const startPlay = () => {
    try {
      playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            playPromise = null;
          })
          .catch((err) => {
            playPromise = null;
            // NotAllowedError is standard browser autoplay policy before user interaction
            if (err.name !== "AbortError" && err.name !== "NotAllowedError") {
              console.warn("Audio notice:", err.message);
            }
          });
      }
    } catch {
      playPromise = null;
    }
  };

  if (playPromise !== null) {
    playPromise.then(startPlay).catch(startPlay);
  } else {
    startPlay();
  }
}

export function stopTrack() {
  if (!globalAudio) {
    currentTrackId = "none";
    return;
  }
  const audio = globalAudio;
  try {
    if (playPromise !== null) {
      playPromise
        .then(() => {
          audio.pause();
          if (audio.src) audio.currentTime = 0;
        })
        .catch(() => {});
    } else {
      audio.pause();
      if (audio.src) audio.currentTime = 0;
    }
  } catch {}
  currentTrackId = "none";
}

export function setMuteState(muted) {
  isMutedState = muted;
  const audio = getAudioInstance();
  if (audio) {
    audio.muted = muted;
  }
}

export function getMuteState() {
  return isMutedState;
}

export function getCurrentTrackId() {
  return currentTrackId;
}

export function duckMusic(ducked) {
  const audio = getAudioInstance();
  if (audio) {
    audio.volume = ducked ? 0.18 : 1.0;
  }
}
