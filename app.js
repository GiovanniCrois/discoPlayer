const PLAYLIST = [
  { title: "SUPERESTRELLA", artist: "Aitana", src: "Music/01.mp3" },
  { title: "Tek It", artist: "Cafuné", src: "Music/02.mp3" },
  { title: "Take Me", artist: "Ian Asher", src: "Music/03.mp3" },
  { title: "Electric Love", artist: "BØRNS", src: "Music/04.mp3" },
  { title: "Linger", artist: "The Cranberries", src: "Music/05.mp3" },
  { title: "The Only Exception", artist: "Paramore", src: "Music/06.mp3" },
  { title: "Something About Us", artist: "Daft Punk", src: "Music/07.mp3" },
  { title: "8 Days A Week", artist: "The Beatles", src: "Music/08.mp3" },
  { title: "Melting", artist: "Cuco", src: "Music/09.mp3" },
  { title: "Happy Together", artist: "The Turtles", src: "Music/10.mp3" },
];

/* ══════════════════════════════════════════════════════
   BOLA DISCO CSS 3D
   (tu código original, adaptado al tamaño del contenedor)
   ══════════════════════════════════════════════════════ */

function buildDiscoBall() {
  const ballWrap = document.getElementById("ball-wrap");
  const discoBall = document.getElementById("discoBall");
  discoBall.innerHTML = "";

  // Radio basado en el tamaño real del contenedor en pantalla
  const radius = ballWrap.offsetWidth / 2;
  const squareSize = Math.max(8, Math.round(radius * 0.11)); // escala con el tamaño
  const prec = 18;
  const fuzzy = 0.001;
  const inc = (Math.PI - fuzzy) / prec;

  for (let t = fuzzy; t < Math.PI; t += inc) {
    const z = radius * Math.cos(t);
    const currentRadius =
      Math.abs(
        radius * Math.cos(0) * Math.sin(t) -
          radius * Math.cos(Math.PI) * Math.sin(t),
      ) / 2.5;

    const circumference = Math.abs(2 * Math.PI * currentRadius);
    const squaresThatFit = Math.max(1, Math.floor(circumference / squareSize));
    const angleInc = (Math.PI * 2 - fuzzy) / squaresThatFit;

    for (let i = angleInc / 2 + fuzzy; i < Math.PI * 2; i += angleInc) {
      const square = document.createElement("div");
      const squareTile = document.createElement("div");

      squareTile.style.width = squareSize + "px";
      squareTile.style.height = squareSize + "px";
      squareTile.style.transformOrigin = "0 0 0";
      squareTile.style.webkitTransformOrigin = "0 0 0";
      squareTile.style.transform = `rotate(${i}rad) rotateY(${t}rad)`;
      squareTile.style.webkitTransform = `rotate(${i}rad) rotateY(${t}rad)`;
      squareTile.style.backgroundColor = randomColor();
      squareTile.style.backfaceVisibility = "hidden";
      squareTile.style.webkitBackfaceVisibility = "hidden";
      // Animación de reflejo — delay aleatorio para que no parpadeen al mismo tiempo
      const delay = randomNumber(0, 20) / 10 + "s";
      squareTile.style.animation = "reflect 2s linear infinite";
      squareTile.style.animationDelay = delay;
      squareTile.style.webkitAnimation = "reflect 2s linear infinite";
      squareTile.style.webkitAnimationDelay = delay;

      square.appendChild(squareTile);
      square.className = "square";

      const x = radius * Math.cos(i) * Math.sin(t);
      const y = radius * Math.sin(i) * Math.sin(t);
      square.style.transform = `translateX(${x}px) translateY(${y}px) translateZ(${z}px)`;
      square.style.webkitTransform = `translateX(${x}px) translateY(${y}px) translateZ(${z}px)`;
      discoBall.appendChild(square);
    }
  }
}
function randomColor() {
  let r = 0,
    g = 0,
    b = 0;
  r = randomNumber(255, 255);
  g = randomNumber(50, 200);
  b = randomNumber(200, 255);
  return `rgb(${r},${g},${b})`;
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/* ══════════════════════════════════════════════════════
   WEB AUDIO API — leer energía del audio en tiempo real
   ══════════════════════════════════════════════════════ */

let audioCtx = null;
let analyser = null;
let freqData = null;

function initAudioContext() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  analyser = audioCtx.createAnalyser();
  analyser.fftSize = 64;
  freqData = new Uint8Array(analyser.frequencyBinCount);

  const source = audioCtx.createMediaElementSource(audio);
  source.connect(analyser);
  analyser.connect(audioCtx.destination);
}

function getEnergy() {
  if (!analyser) return 0;
  analyser.getByteFrequencyData(freqData);
  // Promedio de todas las frecuencias → valor 0.0 a 1.0
  const sum = freqData.reduce((a, b) => a + b, 0);
  return sum / (freqData.length * 255);
}

/* ══════════════════════════════════════════════════════
   LOOP DE ANIMACIÓN — rotación sincronizada al audio
   ══════════════════════════════════════════════════════ */

const discoBall = document.getElementById("discoBall");
const roomCanvas = document.getElementById("room-canvas");
const rc = roomCanvas.getContext("2d");
const glowRing = document.getElementById("glow-ring");

let ballAngle = 0;
let lastTime = null;
let isPlaying = false;

// Colores de los destellos en la habitación
const SPOT_COLORS = [
  "#ff4466",
  "#ff7733",
  "#ffdd22",
  "#44ffaa",
  "#33ccff",
  "#aa55ff",
  "#ff55cc",
  "#66ffee",
];

const SPOTS = Array.from({ length: 16 }, (_, i) => ({
  color: SPOT_COLORS[i % SPOT_COLORS.length],
  size: 40 + Math.random() * 80,
  phase: Math.random() * Math.PI * 2,
  speedX: 0.4 + Math.random() * 0.8,
  speedY: 0.3 + Math.random() * 0.7,
}));

function resizeRoom() {
  roomCanvas.width = window.innerWidth;
  roomCanvas.height = window.innerHeight;
}
window.addEventListener("resize", () => {
  resizeRoom();
  buildDiscoBall();
});
resizeRoom();

function drawRoom(angle, energy) {
  const W = roomCanvas.width,
    H = roomCanvas.height;
  rc.clearRect(0, 0, W, H);
  if (!isPlaying && energy < 0.01) return;

  SPOTS.forEach((s, i) => {
    const ax = angle * s.speedX + s.phase;
    const ay = angle * s.speedY + s.phase * 1.4;
    const bx = W * 0.5 + Math.cos(ax * 2.2 + i * 0.6) * W * 0.44;
    const by = H * 0.5 + Math.sin(ay * 1.8 + i * 0.4) * H * 0.42;
    const sz = s.size * (1 + energy * 1.4);
    const alpha = isPlaying ? 0.45 + energy * 0.55 : 0.12;

    const grd = rc.createRadialGradient(bx, by, 0, bx, by, sz);
    const hex = Math.round(alpha * 180)
      .toString(16)
      .padStart(2, "0");
    grd.addColorStop(0, s.color + hex);
    grd.addColorStop(0.5, s.color + "30");
    grd.addColorStop(1, "transparent");

    rc.beginPath();
    rc.arc(bx, by, sz, 0, Math.PI * 2);
    rc.fillStyle = grd;
    rc.fill();
  });
}

function tick(ts) {
  if (!lastTime) lastTime = ts;
  const dt = Math.min((ts - lastTime) / 1000, 0.05);
  lastTime = ts;

  const energy = getEnergy();

  // Velocidad base cuando no hay audio + boost proporcional a la energía
  // Sin música: gira lento (20°/s). Con música fuerte: hasta 200°/s
  const speedDeg = isPlaying ? 20 + energy * 180 : 12;

  ballAngle += speedDeg * dt;

  // Aplicar rotación al contenedor 3D
  discoBall.style.transform = `rotateY(${ballAngle}deg) rotateX(${89}deg)`;

  drawRoom(ballAngle * (Math.PI / 180), energy);

  requestAnimationFrame(tick);
}

/* ══════════════════════════════════════════════════════
   REPRODUCTOR — estado, controles, audio
   ══════════════════════════════════════════════════════ */

const audio = document.getElementById("audio");
const trackTitle = document.getElementById("track-title");
const trackArtist = document.getElementById("track-artist");
const timeCur = document.getElementById("time-cur");
const timeDur = document.getElementById("time-dur");
const progressBar = document.getElementById("progress-bar");
const progressFill = document.getElementById("progress-fill");
const btnPlay = document.getElementById("btn-play");
const iconPlay = document.getElementById("icon-play");
const iconPause = document.getElementById("icon-pause");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const volSlider = document.getElementById("vol-slider");

let currentIndex = 0;

function loadTrack(index, autoplay = false) {
  const track = PLAYLIST[index];
  audio.src = track.src;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  timeCur.textContent = "0:00";
  timeDur.textContent = "0:00";
  progressFill.style.width = "0%";
  if (autoplay) playTrack();
}

function playTrack() {
  initAudioContext();
  if (audioCtx.state === "suspended") audioCtx.resume();
  audio.play().catch(() => {});
  isPlaying = true;
  glowRing.classList.add("active");
  btnPlay.classList.add("playing");
  iconPlay.style.display = "none";
  iconPause.style.display = "block";
}

function pauseTrack() {
  audio.pause();
  isPlaying = false;
  glowRing.classList.remove("active");
  btnPlay.classList.remove("playing");
  iconPlay.style.display = "block";
  iconPause.style.display = "none";
}

function togglePlay() {
  isPlaying ? pauseTrack() : playTrack();
}

function prevTrack() {
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  currentIndex = (currentIndex - 1 + PLAYLIST.length) % PLAYLIST.length;
  loadTrack(currentIndex, isPlaying);
}

function nextTrack() {
  currentIndex = (currentIndex + 1) % PLAYLIST.length;
  loadTrack(currentIndex, isPlaying);
}

function formatTime(s) {
  if (isNaN(s)) return "0:00";
  return `${Math.floor(s / 60)}:${Math.floor(s % 60)
    .toString()
    .padStart(2, "0")}`;
}

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const pct = audio.currentTime / audio.duration;
  progressFill.style.width = pct * 100 + "%";
  timeCur.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
  timeDur.textContent = formatTime(audio.duration);
});

audio.addEventListener("ended", nextTrack);

function seekTo(e) {
  if (!audio.duration) return;
  const rect = progressBar.getBoundingClientRect();
  const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
  audio.currentTime = Math.max(0, Math.min(1, x / rect.width)) * audio.duration;
}
progressBar.addEventListener("click", seekTo);
progressBar.addEventListener("touchstart", seekTo, { passive: true });

volSlider.addEventListener("input", () => {
  audio.volume = volSlider.value / 100;
});
audio.volume = volSlider.value / 100;

btnPlay.addEventListener("click", togglePlay);
btnPrev.addEventListener("click", prevTrack);
btnNext.addEventListener("click", nextTrack);

/* ─── Arranque ───────────────────────────────────────── */
buildDiscoBall(); // construir la bola CSS 3D
loadTrack(0); // cargar primera canción
requestAnimationFrame(tick); // iniciar loop
