'use client';
import { useEffect } from 'react';

/**
 * useTypefaceCycle — efecto "Typeface Transition" del hero (word-at-once) con
 * fuente en reposo que AVANZA entre ráfagas.
 *
 * Flujo: llegas a la página con la fuente original → tras `initialDelay` ocurre
 * una ráfaga (barrido rápido) → el título ATERRIZA y se queda en la fuente 1
 * durante el tiempo muerto → otra ráfaga → se queda en la fuente 2 → … → última
 * fuente → la siguiente ráfaga vuelve a la original, y el ciclo se repite.
 *
 * CLAVE DE LAYOUT — "mantener el espacio, adaptar el tamaño de cada fuente":
 * El espacio que ocupa el título original (Geist) es el de referencia (alto H0,
 * ancho de la columna) y NO debe cambiar. A igual font-size cada tipografía ocupa
 * un ancho distinto, así que CADA UNA lleva su propio tamaño: el mayor (sin pasar
 * del base) con el que todas las líneas caben enteras en la columna. Los saltos de
 * línea son siempre los de la original, así ninguna fuente parte una palabra ni
 * pasa el título de dos líneas a una. En vertical se centra lo DIBUJADO (de la
 * punta de las mayúsculas a la última línea base), no la caja de la fuente, porque
 * cada una trae márgenes internos distintos. Reservamos min-height: H0, así
 * cambiar de fuente no empuja el contenido de abajo.
 *
 * Otras decisiones de rendimiento/calidad:
 * - font-family NO es animable: el efecto es un swap discreto del family.
 * - Fuentes DECORATIVAS cargadas bajo demanda con la CSS Font Loading API
 *   (document.fonts.load) tras requestIdleCallback; el ciclo solo arranca cuando
 *   están listas → sin FOUT a mitad de animación. La calibración corre una vez
 *   tras la carga (y al hacer resize, con debounce).
 * - Pausa cuando el hero sale del viewport (IntersectionObserver) o la pestaña se
 *   oculta (visibilitychange). Al pausar a media ráfaga NO se avanza el reposo.
 * - Respeta prefers-reduced-motion (no hace nada).
 *
 * @param {React.RefObject<HTMLElement>} titleRef  ref al <h1>
 * @param {{family:string, weight:number}[]} fonts  secuencia ordenada por contraste
 * @param {object} options
 */
export function useTypefaceCycle(titleRef, fonts, options = {}) {
  const {
    text = '',
    enabled = true,        // false mientras el boot overlay tapa el hero (no cargar fuentes ni animar)
    initialDelay = 3000,   // estado normal inicial antes de la 1ª ráfaga
    deadTimeMin = 10000,   // tiempo muerto mínimo entre ráfagas
    deadTimeMax = 15000,   // tiempo muerto máximo
    swapMs = 100,          // duración de cada tipografía en el barrido
    maxSweep = 14,         // nº de cambios rápidos por ráfaga (independiente de N)
  } = options;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!enabled) return;
    const el = titleRef.current;
    if (!el || !fonts || fonts.length === 0) return;

    // Accesibilidad: sin movimiento, sin efecto.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const N = fonts.length;
    const fits = new Array(N).fill(null); // calibración por fuente: { size, lineHeight, shift }
    let cancelled = false;
    let timer = null;
    let inView = true;
    let tabVisible = !document.hidden;
    let fontsLoaded = false;
    let calibrated = false;
    let bursting = false;
    let shown = -1;        // fuente que se ve ahora mismo (-1 = original)
    let restFont = -1;     // fuente en reposo actual (-1 = original)
    let target = -1;       // fuente en la que aterrizará la ráfaga en curso
    let resizeTimer = null;

    const canRun = () => inView && tabVisible && fontsLoaded && !cancelled;
    const deadTime = () => deadTimeMin + Math.random() * (deadTimeMax - deadTimeMin);
    // Secuencia de reposo: -1(original) → 0 → 1 → … → N-1 → -1 → …
    const nextRest = (k) => { const n = k + 1; return n >= N ? -1 : n; };

    const block = el.querySelector('[data-title-block]'); // envuelve las palabras
    const setShift = (px) => { if (block) block.style.transform = px ? `translateY(${px}px)` : ''; };

    // Aplica una fuente con su calibración (-1 = original: limpia inline).
    const applyFont = (idx) => {
      shown = idx;
      const font = fonts[idx];
      const fit = fits[idx];
      el.style.fontFamily = font ? font.family : '';
      el.style.fontWeight = font ? String(font.weight) : '';
      el.style.fontSize = fit ? `${fit.size}px` : '';
      el.style.lineHeight = fit ? String(fit.lineHeight) : '';
      setShift(fit ? fit.shift : 0);
    };

    // Centrado vertical dentro de la caja fija H0 (sin huecos arriba/abajo).
    const enableBox = () => {
      el.style.display = 'flex';
      el.style.flexDirection = 'column';
      el.style.justifyContent = 'center';
    };
    const clearBox = () => {
      el.style.display = '';
      el.style.flexDirection = '';
      el.style.justifyContent = '';
      el.style.minHeight = '';
    };

    // Palabras y espacios del título (ver TypefaceTitle).
    const words = [...el.querySelectorAll('[data-word]')];
    const gaps = [...el.querySelectorAll('[data-gap]')];
    const freeLines = () => {
      el.style.whiteSpace = '';
      gaps.forEach((g) => { g.style.display = ''; });
    };

    // Mide el título tal como está puesto: ancho de la línea más ancha (contando los
    // trazos que sobresalen: Faster One, Shrikhand…) y, respecto al centro de la
    // caja, dónde empieza lo dibujado, la última línea base y el trazo más bajo.
    // `overlap`: cuánto se pisa una línea con la siguiente.
    const ctx = document.createElement('canvas').getContext('2d');
    const measure = (lines, center) => {
      const cs = getComputedStyle(el);
      const spacing = parseFloat(cs.letterSpacing) || 0;
      ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const m = { width: 0, top: 0, baseline: 0, bottom: 0, overlap: 0 };
      lines.forEach((line, i) => {
        const first = line[0].getBoundingClientRect();
        const last = line[line.length - 1].getBoundingClientRect();
        const ink = ctx.measureText(line.map((w) => w.textContent).join(' '));
        // Va centrada: cuenta doble el lado que más sobresale.
        const sideInk = Math.max(0, ink.actualBoundingBoxLeft, ink.actualBoundingBoxRight - ink.width - spacing);
        const baseline = first.top + ink.fontBoundingBoxAscent - center;
        const top = baseline - ink.actualBoundingBoxAscent;
        if (i === 0) m.top = top;
        else m.overlap = Math.max(m.overlap, m.bottom - top);
        m.width = Math.max(m.width, last.right - first.left + 2 * sideInk);
        m.baseline = baseline;
        m.bottom = baseline + ink.actualBoundingBoxDescent;
      });
      return m;
    };

    // Calibración: fija los saltos de línea de la original, mide cada fuente a
    // tamaño base y, como todo es proporcional al font-size, saca su tamaño con una
    // regla de tres. Todo síncrono ⇒ sin estados intermedios visibles.
    const calibrate = () => {
      const current = shown;
      el.style.minHeight = '';
      freeLines();
      applyFont(-1);
      const cs = getComputedStyle(el);
      const baseSize = parseFloat(cs.fontSize) || 16;
      const baseLineHeight = (parseFloat(cs.lineHeight) || baseSize) / baseSize;
      const box = el.getBoundingClientRect();
      const H0 = box.height;
      const center = box.top + H0 / 2;
      const available = el.clientWidth;

      // Líneas de la original: una palabra más abajo que la anterior abre línea.
      const lines = [];
      let top = null;
      words.forEach((word, i) => {
        const y = word.getBoundingClientRect().top;
        const breaks = top !== null && y - top > baseSize / 2;
        if (top === null || breaks) { lines.push([word]); top = y; }
        else lines[lines.length - 1].push(word);
        if (breaks) gaps[i - 1].style.display = 'block';
      });
      el.style.whiteSpace = 'nowrap';

      const original = measure(lines, center);
      const target = (original.top + original.baseline) / 2; // centro óptico común
      // Cuánto puede asomar lo dibujado sin tocar el nombre (arriba) ni el texto (abajo).
      const roomAbove = H0 / 2 + target + Math.min(6, baseSize * 0.1);
      const roomBelow = H0 / 2 - target + Math.min(16, baseSize * 0.25);

      for (let i = 0; i < N; i++) {
        el.style.fontFamily = fonts[i].family;
        el.style.fontWeight = String(fonts[i].weight);
        el.style.fontSize = `${baseSize}px`;
        el.style.lineHeight = String(baseLineHeight);
        let m = measure(lines, center);
        let lineHeight = baseLineHeight;
        if (m.overlap > 0) { // trazos altos (Pacifico): separa las líneas lo justo
          lineHeight += m.overlap / baseSize + 0.02;
          el.style.lineHeight = String(lineHeight);
          // La caja puede crecer: mide desde su propio centro.
          const grown = el.getBoundingClientRect();
          m = measure(lines, grown.top + grown.height / 2);
        }
        const middle = (m.top + m.baseline) / 2;
        const scale = Math.min(
          1,
          available / m.width,
          H0 / (lines.length * lineHeight * baseSize),
          roomAbove / (middle - m.top),
          roomBelow / (m.bottom - middle)
        );
        fits[i] = {
          size: Math.floor(baseSize * scale * 10) / 10,
          lineHeight,
          shift: Math.round((target - middle * scale) * 10) / 10,
        };
      }

      // Restaura la fuente que se estaba viendo y fija la caja a H0.
      applyFont(current);
      el.style.minHeight = `${Math.ceil(H0)}px`;
      calibrated = true;
    };

    // Carga diferida; recién aquí (fuentes listas) calibramos y abrimos el ciclo.
    const loadFonts = async () => {
      try {
        if (document.fonts && document.fonts.load) {
          await Promise.all(
            fonts.map((f) => document.fonts.load(`${f.weight} 1em ${f.family}`, text || 'Ag'))
          );
        }
      } catch { /* si falla, seguimos: el navegador usará lo que tenga */ }
      if (cancelled) return;
      enableBox();
      calibrate();
      fontsLoaded = true;
    };

    // --- Ráfaga: barrido rápido (variado) que aterriza en la próxima fuente ---
    const startBurst = () => {
      bursting = true;
      target = nextRest(restFont);
      const sweep = Math.min(maxSweep, N);
      const start = Math.floor(Math.random() * N);
      let i = 0;
      const step = () => {
        if (!canRun()) { abortBurst(); return; }
        if (i < sweep) {
          applyFont((start + i) % N);   // recorre la lista (orden por contraste)
          i++;
          timer = setTimeout(step, swapMs);
        } else {
          completeBurst();
        }
      };
      step();
    };

    // Completada: avanza la fuente en reposo y aterriza en ella.
    const completeBurst = () => {
      if (timer) { clearTimeout(timer); timer = null; }
      restFont = target;
      applyFont(restFont);
      bursting = false;
      if (canRun()) scheduleNext(deadTime());
    };

    // Interrumpida (scroll/pestaña): NO avanza; vuelve a la fuente en reposo previa.
    const abortBurst = () => {
      if (timer) { clearTimeout(timer); timer = null; }
      applyFont(restFont);
      bursting = false;
    };

    const scheduleNext = (delay) => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(fire, delay);
    };

    const fire = () => {
      timer = null;
      if (cancelled) return;
      if (!fontsLoaded) { if (inView && tabVisible) scheduleNext(400); return; }
      if (!inView || !tabVisible) return; // pause() ya limpió; resume reprograma
      startBurst();
    };

    const pause = () => {
      if (timer) { clearTimeout(timer); timer = null; }
      if (bursting) abortBurst();
    };
    const resume = () => {
      if (!cancelled && inView && tabVisible && !timer && !bursting) scheduleNext(deadTime());
    };

    // --- Observers (pausa fuera de viewport / pestaña oculta) ---
    const io = new IntersectionObserver((entries) => {
      // Pueden llegar varios avisos juntos (salir y volver rápido): vale el último.
      inView = entries[entries.length - 1].isIntersecting;
      if (inView) resume(); else pause();
    }, { threshold: 0 });
    io.observe(el);

    const onVis = () => {
      tabVisible = !document.hidden;
      if (tabVisible) resume(); else pause();
    };
    document.addEventListener('visibilitychange', onVis);

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { if (calibrated) calibrate(); }, 200);
    };
    window.addEventListener('resize', onResize);

    // --- Arranque ---
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 200));
    idle(() => { if (!cancelled) loadFonts(); });
    scheduleNext(initialDelay); // 3s de estado normal antes de la 1ª ráfaga

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
      clearTimeout(resizeTimer);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', onResize);
      applyFont(-1);
      freeLines();
      clearBox();
    };
  }, [titleRef, fonts, text, enabled, initialDelay, deadTimeMin, deadTimeMax, swapMs, maxSweep]);
}
