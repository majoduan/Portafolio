'use client';
import React, { useEffect, useRef } from 'react';

// Número que gira como las rodelas de un candado: cada cifra es una tira que
// baja, da una o dos vueltas, se pasa un poco y encaja en su sitio. Las rodelas
// frenan de izquierda a derecha.
// El valor real va en texto normal (lectores de pantalla y buscadores); las
// tiras son decorativas.

const FIRST_MS = 1300;   // lo que tarda la primera rodela
const STAGGER_MS = 600;  // cuánto más tarda cada rodela siguiente
const BACK = 1.1;        // fuerza del rebote al encajar
const SPARE = 2;         // cifras extra por encima del destino, para el rebote
const SAMPLES = 40;
const ENTER_MS = 250;    // la primera vez espera en 0 a que la cifra aparezca

const easeOutBack = (x) => 1 + (BACK + 1) * (x - 1) ** 3 + BACK * (x - 1) ** 2;

const buildWheels = (value) => {
  let order = 0;
  return [...value].map((char) => {
    if (!/\d/.test(char)) return { char };
    const digit = Number(char);
    const rest = (order + 1) * 10 + digit;
    const wheel = { digit, rest, top: rest + SPARE, duration: FIRST_MS + STAGGER_MS * order };
    order += 1;
    return wheel;
  });
};

// Desplazamiento de la tira (en % de su alto) para que se vea la posición `pos`
const offset = (pos, top) => `translateY(${(-(top - pos) / (top + 1)) * 100}%)`;

const LockNumber = React.memo(({ value, play }) => {
  const rootRef = useRef(null);
  const playedRef = useRef(false);
  const wheels = buildWheels(value);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !play) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const running = [...root.querySelectorAll('[data-rest]')].map((strip) => {
      const rest = Number(strip.dataset.rest);
      const top = rest + SPARE;
      // La primera vez parte de 0; después, de la cifra que ya se ve, para que
      // al volver a la sección no salte.
      const from = playedRef.current ? rest % 10 : 0;
      const frames = Array.from({ length: SAMPLES + 1 }, (_, i) => ({
        transform: offset(from + (rest - from) * easeOutBack(i / SAMPLES), top),
      }));
      return strip.animate(frames, {
        duration: Number(strip.dataset.duration),
        delay: playedRef.current ? 0 : ENTER_MS,
        fill: 'backwards',
        easing: 'linear',
      });
    });
    playedRef.current = true;
    return () => running.forEach((animation) => animation.cancel());
  }, [play, value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={rootRef} className="lock-number" aria-hidden="true">
        {wheels.map((wheel, i) => (wheel.char ? (
          <span key={i}>{wheel.char}</span>
        ) : (
          <span key={i} className="lock-wheel">
            <span
              className="lock-strip"
              data-rest={wheel.rest}
              data-duration={wheel.duration}
              style={{ transform: offset(wheel.rest, wheel.top) }}
            >
              {Array.from({ length: wheel.top + 1 }, (_, k) => (wheel.top - k) % 10).join('\n')}
            </span>
          </span>
        )))}
      </span>
    </>
  );
});

LockNumber.displayName = 'LockNumber';

export default LockNumber;
