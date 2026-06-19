# 🪩 Disco Player

Reproductor de audio minimalista con bola disco animada. Mobile-first, sin dependencias, listo para GitHub Pages o Vercel.

---

## Estructura del proyecto

```
disco-player/
├── index.html
├── style.css
├── app.js
├── music/
│   ├── 01.mp3        ← tus archivos MP3 aquí
│   ├── 02.mp3
│   └── ...
└── README.md
```

---

## Agregar tus canciones

1. Copia tus archivos MP3 a la carpeta `music/`
2. Abre `app.js` y edita el array `PLAYLIST` al inicio del archivo:

```js
const PLAYLIST = [
  { title: 'September',     artist: 'Earth Wind & Fire', src: 'music/september.mp3' },
  { title: 'Stayin Alive',  artist: 'Bee Gees',          src: 'music/stayin-alive.mp3' },
  { title: 'Le Freak',      artist: 'Chic',              src: 'music/le-freak.mp3' },
  // ... hasta 10 canciones
];
```

---

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub (puede ser público)
2. Sube todos los archivos (incluyendo la carpeta `music/`)
3. Ve a **Settings → Pages**
4. En *Source* selecciona `main` branch → `/root`
5. Guarda — en unos segundos tendrás tu URL pública

> ⚠️ GitHub tiene un límite de ~100MB por repositorio. Un MP3 típico de 4 minutos pesa entre 4-8MB, así que caben fácilmente 6-10 canciones.

---

## Publicar en Vercel

1. Importa el repositorio desde [vercel.com](https://vercel.com)
2. Framework Preset: **Other** (no selecciones ninguno)
3. Deploy — listo

---

## Notas

- La velocidad de giro y los destellos reaccionan al volumen real de la música via `AudioContext`
- En iOS el audio requiere un tap del usuario antes de reproducir (limitación del navegador, no del código)
- Funciona en Chrome, Safari, Firefox — mobile y desktop
