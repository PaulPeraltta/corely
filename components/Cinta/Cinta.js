'use client';

import { useEffect, useRef, useState } from 'react';
import s from './Cinta.module.css';

const servicios = [
  'Marketing digital',
  'Desarrollo web',
  'Google Maps',
  'Fotos y videos',
  'Web Care',
  'Soluciones integrales',
];

const ISO_PATH =
  'M3415 4615 c-285 -53 -570 -200 -767 -397 l-68 -67 -132 34 c-200 51 ' +
  '-272 60 -488 59 -157 0 -217 -4 -310 -22 -441 -83 -803 -284 -1091 -605 -222 ' +
  '-247 -380 -565 -450 -907 -21 -103 -24 -140 -24 -355 1 -223 3 -249 28 -370 ' +
  '35 -161 81 -303 145 -437 553 -1170 2084 -1454 3024 -560 270 258 465 610 540 ' +
  '978 l22 112 91 27 c329 97 655 356 819 648 263 472 182 1080 -200 1486 -171 ' +
  '182 -374 301 -619 363 -108 27 -403 34 -520 13z m333 -551 c46 -9 115 -34 172 ' +
  '-62 78 -38 110 -61 181 -132 153 -151 218 -298 226 -505 6 -148 -9 -223 -72 ' +
  '-350 -158 -323 -524 -487 -870 -391 -201 56 -380 211 -471 410 -48 105 -66 ' +
  '206 -62 340 3 103 8 134 34 207 84 236 304 430 549 484 83 18 221 18 313 -1z ' +
  'm-1557 -420 c52 -9 98 -19 102 -23 4 -4 0 -52 -9 -107 -19 -119 -15 -318 11 ' +
  '-439 72 -342 278 -647 563 -833 94 -61 257 -135 340 -153 52 -12 53 -13 46 ' +
  '-43 -23 -114 -99 -286 -177 -402 -244 -365 -668 -594 -1102 -594 -621 0 -1153 ' +
  '448 -1277 1075 -24 125 -26 342 -4 465 79 436 391 810 816 978 83 33 214 68 ' +
  '305 81 100 14 285 12 386 -5z';

function Isotipo() {
  return (
    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 500 500" className={s.iso}>
      <g transform="translate(0.000000,500.000000) scale(0.100000,-0.100000)" fill="currentColor" stroke="none">
        <path d={ISO_PATH} />
      </g>
    </svg>
  );
}

export default function Cinta() {
  const bandaRef = useRef(null);
  const cintaRef = useRef(null);
  const [pausada, setPausada] = useState(false);
  const soltar = () => setPausada(false);

  useEffect(() => {
    const banda = bandaRef.current;
    const cinta = cintaRef.current;
    if (!banda || !cinta) return;
    if (
      !window.matchMedia('(hover:hover) and (pointer:fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const items = [...cinta.querySelectorAll('span')];
    let mx = null;
    let raf = 0;

    const pintar = () => {
      if (mx === null || !banda.isConnected) {
        raf = 0;
        return;
      }
      const x = mx - cinta.getBoundingClientRect().left;
      const d = items.map((el) => {
        const w = el.offsetWidth - 28;
        const c = el.offsetLeft + el.parentNode.offsetLeft + w / 2;
        const k = Math.min(1, Math.abs(x - c) / 300);
        const sc = 1 + 0.3 * Math.pow(Math.cos((k * Math.PI) / 2), 2);
        return { sc, extra: w * (sc - 1) };
      });
      const total = d.reduce((a, b) => a + b.extra, 0);
      let antes = 0;
      items.forEach((el, i) => {
        el.style.transform = `translateX(${antes + d[i].extra / 2 - total / 2}px) scale(${d[i].sc})`;
        antes += d[i].extra;
      });
      raf = requestAnimationFrame(pintar);
    };

    const alMover = (e) => {
      mx = e.clientX;
      if (!raf) pintar();
    };

    const alSalir = () => {
      mx = null;
      cancelAnimationFrame(raf);
      raf = 0;
      items.forEach((el) => {
        el.style.transform = '';
      });
    };

    banda.addEventListener('pointermove', alMover);
    banda.addEventListener('pointerleave', alSalir);

    return () => {
      cancelAnimationFrame(raf);
      banda.removeEventListener('pointermove', alMover);
      banda.removeEventListener('pointerleave', alSalir);
      items.forEach((el) => {
        el.style.transform = '';
      });
    };
  }, []);

  /* Se detiene solo mientras se mantiene apretada (clic o dedo). */
  return (
    <div aria-hidden="true" className={s.banda} ref={bandaRef} onPointerDown={(e) => { if (e.button === 0) setPausada(true); }}
      onPointerUp={soltar} onPointerLeave={soltar} onPointerCancel={soltar} onContextMenu={soltar}>
      <div className={s.cinta} ref={cintaRef} style={pausada ? { animationPlayState: 'paused' } : undefined}>
        {[0, 1].map((copia) => (
          <div key={copia} className={s.grupo}>
            {servicios.map((texto) => (
              <span key={texto} className={s.item}>
                {texto}
                <Isotipo />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
