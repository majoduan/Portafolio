// Tipografías "llamativas" para el efecto Typeface Transition del hero (home).
//
// Self-hosted con next/font/local desde assets/fonts/hero/*.woff2: subconjuntos
// generados por scripts/subset-hero-fonts.mjs (Google Fonts `text=`, solo los
// glifos del título + alfabeto/acentos). Antes next/font/google traía cada
// familia completa: 169 woff2 (2,9 MB) en el build, ≈ 500 KB descargados al
// arrancar el ciclo y ≈ 90 KB de CSS @font-face render-blocking en TODAS las
// rutas. Ahora: 15 archivos, 266 KB en total, ~3 KB de CSS.
//
// `preload: false`: son DECORATIVAS; useTypefaceCycle las carga bajo demanda con
// la CSS Font Loading API cuando el boot termina y el hero está en viewport.
//
// El orden está pensado para máximo contraste entre vecinas (ver hook).
import localFont from 'next/font/local';

// next/font exige objetos literales (analiza los argumentos en build).
const abril        = localFont({ src: '../assets/fonts/hero/abril-fatface-400.woff2',        display: 'swap', preload: false, weight: '400' });
const pixelify     = localFont({ src: '../assets/fonts/hero/pixelify-sans-700.woff2',        display: 'swap', preload: false, weight: '700' });
const leckerli     = localFont({ src: '../assets/fonts/hero/leckerli-one-400.woff2',         display: 'swap', preload: false, weight: '400' });
const orbitron     = localFont({ src: '../assets/fonts/hero/orbitron-700.woff2',             display: 'swap', preload: false, weight: '700' });
const butcherman   = localFont({ src: '../assets/fonts/hero/butcherman-400.woff2',           display: 'swap', preload: false, weight: '400' });
const megrim       = localFont({ src: '../assets/fonts/hero/megrim-400.woff2',               display: 'swap', preload: false, weight: '400' });
const luckiest     = localFont({ src: '../assets/fonts/hero/luckiest-guy-400.woff2',         display: 'swap', preload: false, weight: '400' });
const specialElite = localFont({ src: '../assets/fonts/hero/special-elite-400.woff2',        display: 'swap', preload: false, weight: '400' });
const rampart      = localFont({ src: '../assets/fonts/hero/rampart-one-400.woff2',          display: 'swap', preload: false, weight: '400' });
const newRocker    = localFont({ src: '../assets/fonts/hero/new-rocker-400.woff2',           display: 'swap', preload: false, weight: '400' });
const rubikGlitch  = localFont({ src: '../assets/fonts/hero/rubik-glitch-400.woff2',         display: 'swap', preload: false, weight: '400' });
const barrio       = localFont({ src: '../assets/fonts/hero/barrio-400.woff2',               display: 'swap', preload: false, weight: '400' });
const marker       = localFont({ src: '../assets/fonts/hero/permanent-marker-400.woff2',     display: 'swap', preload: false, weight: '400' });
const fascinate    = localFont({ src: '../assets/fonts/hero/fascinate-inline-400.woff2',     display: 'swap', preload: false, weight: '400' });
const rye          = localFont({ src: '../assets/fonts/hero/rye-400.woff2',                  display: 'swap', preload: false, weight: '400' });

// Secuencia ordenada por contraste entre vecinas (15 fuentes, una por estilo).
// Criterio para añadir otra: que a su tamaño calibrado llene el espacio del título
// casi como la original (≥ 85 % del ancho y del alto; las condensadas dejan hueco
// a los lados y las muy anchas quedan bajitas) y que su estilo no esté ya.
// `family` es el font-family resuelto por next/font (incluye su fallback); `weight`
// evita el faux-bold en las fuentes de un solo peso.
export const HERO_CYCLE_FONTS = [
  { family: abril.style.fontFamily,        weight: 400 }, // didone gruesa
  { family: pixelify.style.fontFamily,     weight: 700 }, // pixel / 8 bits
  { family: leckerli.style.fontFamily,     weight: 400 }, // script de pincel
  { family: orbitron.style.fontFamily,     weight: 700 }, // geométrica techno
  { family: butcherman.style.fontFamily,   weight: 400 }, // terror
  { family: megrim.style.fontFamily,       weight: 400 }, // geométrica fina
  { family: luckiest.style.fontFamily,     weight: 400 }, // cómic en mayúsculas
  { family: specialElite.style.fontFamily, weight: 400 }, // máquina de escribir
  { family: rampart.style.fontFamily,      weight: 400 }, // 3D extruida / contorno
  { family: newRocker.style.fontFamily,    weight: 400 }, // gótica
  { family: rubikGlitch.style.fontFamily,  weight: 400 }, // interferencia digital
  { family: barrio.style.fontFamily,       weight: 400 }, // recortes gruesos y finos
  { family: marker.style.fontFamily,       weight: 400 }, // marcador a mano
  { family: fascinate.style.fontFamily,    weight: 400 }, // art déco con línea interior
  { family: rye.style.fontFamily,          weight: 400 }, // slab western
];
