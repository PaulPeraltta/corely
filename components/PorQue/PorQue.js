'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import Logo from '@/components/Logo/Logo';
import styles from './PorQue.module.css';

const motivos = [
  ['Miramos el negocio, no solo la publicación', 'Antes de publicar, entendemos qué vendés y a quién.'],
  ['Conectamos marketing y tecnología', 'Lo que publicás y tu web trabajan para lo mismo.'],
  ['Cuidamos los detalles', 'Revisamos textos, fotos y funcionamiento antes de que salga.'],
  ['Nos adaptamos a cada proyecto', 'Un restaurante no necesita lo mismo que un estudio jurídico.'],
  ['Trabajamos cerca tuyo', 'Hablás directo con quienes hacen el trabajo.'],
];

const espacio = 12;
const filas = [[0, 1], [2, 3], [4]];

function medirEscritorio(ancho, botones) {
  let x = 0;
  let y = 0;
  let altoFila = 0;

  const compactos = botones.map(boton => {
    boton.style.width = ancho < 700 ? ancho + 'px' : 'max-content';
    const rect = boton.getBoundingClientRect();
    const w = Math.ceil(rect.width);
    const h = Math.ceil(rect.height);
    if (x > 0 && x + w > ancho) {
      x = 0;
      y += altoFila + espacio;
      altoFila = 0;
    }
    const caja = { x, y, w, h };
    x += w + espacio;
    altoFila = Math.max(altoFila, h);
    return caja;
  });

  const expandidos = botones.map((boton, i) => {
    const w = ancho < 700 ? ancho : Math.min(ancho, Math.max(compactos[i].w, 330));
    boton.dataset.abierta = 'true';
    boton.style.width = w + 'px';
    const detalle = boton.lastElementChild;
    detalle.style.width = (w - 52) + 'px';
    const h = Math.ceil(boton.getBoundingClientRect().height);
    boton.dataset.abierta = 'false';
    detalle.style.width = '';
    return { w, h };
  });

  return { ancho, compactos, expandidos };
}

function seCruzan(a, b) {
  const margen = espacio - 1;
  return a.x < b.x + b.w + margen && b.x < a.x + a.w + margen
    && a.y < b.y + b.h + margen && b.y < a.y + a.h + margen;
}

function liquid({ ancho, compactos, expandidos }, activa) {
  if (activa < 0) return compactos;
  const cajas = [];
  const expandida = expandidos[activa];
  cajas[activa] = {
    ...expandida,
    x: Math.min(compactos[activa].x, ancho - expandida.w),
    y: compactos[activa].y,
  };
  const colocadas = [cajas[activa]];

  compactos.forEach((original, i) => {
    if (i === activa) return;
    const { x, y, w, h } = original;
    const xs = [0, x, ancho - w];
    const ys = [0, y];
    colocadas.forEach(caja => {
      xs.push(caja.x + caja.w + espacio, caja.x - w - espacio);
      ys.push(caja.y + caja.h + espacio);
    });

    let mejor = original;
    let costo = Infinity;
    for (const izquierda of xs) {
      for (const arriba of ys) {
        const candidata = { x: izquierda, y: arriba, w, h };
        if (izquierda < 0 || arriba < 0 || izquierda + w > ancho || colocadas.some(caja => seCruzan(candidata, caja))) continue;
        const distancia = (izquierda - x) ** 2 + ((arriba - y) * 2.5) ** 2;
        if (distancia < costo) {
          costo = distancia;
          mejor = candidata;
        }
      }
    }

    cajas[i] = mejor;
    colocadas.push(mejor);
  });

  return cajas;
}

function mosaico(ancho, botones, activa) {
  const espacio = 10;
  const anchoAbierto = Math.round((ancho - espacio) * .63);
  const cajas = [];
  let y = 0;

  for (const fila of filas) {
    const anchos = fila.map(i => {
      if (fila.length === 1) return ancho;
      if (!fila.includes(activa)) return (ancho - espacio) / 2;
      return i === activa ? anchoAbierto : ancho - espacio - anchoAbierto;
    });
    const alturas = fila.map((i, columna) => {
      const boton = botones[i];
      boton.style.width = anchos[columna] + 'px';
      const titulo = boton.firstElementChild;
      const detalle = titulo.nextElementSibling;
      detalle.style.width = ((i === 4 ? ancho : anchoAbierto) - 28) + 'px';
      return 32 + titulo.offsetHeight + (i === activa ? 10 + detalle.offsetHeight : 30);
    });

    const h = Math.max(fila.length === 1 && activa !== fila[0] ? 84 : 124, ...alturas);
    let x = 0;
    fila.forEach((i, columna) => {
      cajas[i] = { x, y, w: anchos[columna], h };
      x += anchos[columna] + espacio;
    });
    y += h + espacio;
  }
  return cajas;
}

function Motivos({ movil = false }) {
  const raiz = useRef(null);
  const muestras = useRef(null);
  const [activa, setActiva] = useState(movil ? 0 : -1);
  const [medidas, setMedidas] = useState(null);
  const ancho = medidas?.ancho ?? 0;
  const cajas = medidas && (movil ? medidas.estados[activa + 1] : liquid(medidas, activa));
  const medidaDetalle = movil ? Math.round((ancho - 10) * .63) - 28 : 0;

  useLayoutEffect(() => {
    const elemento = raiz.current;
    const botones = Array.from(muestras.current.children);
    let anterior = 0;
    let frame = 0;
    let montado = true;

    function medir(forzar = false) {
      frame = 0;
      const ancho = elemento.clientWidth;
      if (!montado || !ancho || (ancho === anterior && !forzar)) return;
      anterior = ancho;
      muestras.current.dataset.estrecha = ancho < 700;
      setMedidas(movil
        ? { ancho, estados: [-1, 0, 1, 2, 3, 4].map(activa => mosaico(ancho, botones, activa)) }
        : medirEscritorio(ancho, botones));
    }

    function programar() {
      if (montado && !frame) frame = requestAnimationFrame(() => medir());
    }

    const observador = new ResizeObserver(programar);
    observador.observe(elemento);
    document.fonts.ready.then(() => {
      if (!montado) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => medir(true));
    });
    programar();

    return () => {
      montado = false;
      observador.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [movil]);

  function mover(evento) {
    if (evento.pointerType === 'touch') return;
    const caja = cajas?.[activa];
    const rect = raiz.current.getBoundingClientRect();
    const x = evento.clientX - rect.left;
    const y = evento.clientY - rect.top;
    if (caja && x >= caja.x && x <= caja.x + caja.w && y >= caja.y && y <= caja.y + caja.h) return;
    const boton = evento.target.closest('button[data-indice]');
    setActiva(boton ? Number(boton.dataset.indice) : -1);
  }

  const className = movil ? styles.mo : styles.dif;

  return (
    <div
      ref={raiz}
      className={movil ? styles.mosaico : styles.difs}
      data-medida={Boolean(cajas)}
      data-estrecha={!movil && ancho > 0 && ancho < 700}
      style={cajas ? { height: Math.max(...cajas.map(caja => caja.y + caja.h)) } : undefined}
      onPointerMove={movil ? undefined : mover}
      onMouseLeave={movil ? undefined : () => setActiva(-1)}
    >
      {motivos.map(([titulo, detalle], i) => {
        const caja = cajas?.[i];
        const abierta = activa === i;
        return (
          <button
            type="button"
            key={titulo}
            className={className}
            data-indice={i}
            data-abierta={abierta}
            aria-expanded={abierta}
            aria-label={titulo}
            aria-describedby={abierta ? `motivo-${movil ? 'movil' : 'escritorio'}-${i}` : undefined}
            style={caja ? { left: caja.x, top: caja.y, width: caja.w, height: caja.h } : undefined}
            onClick={() => setActiva(movil && abierta ? -1 : i)}
            onFocus={movil ? undefined : () => setActiva(i)}
            onBlur={movil ? undefined : () => setActiva(-1)}
          >
            {movil ? <b>{titulo}</b> : titulo}
            <span
              className={styles.detalle}
              id={`motivo-${movil ? 'movil' : 'escritorio'}-${i}`}
              aria-hidden={!abierta}
              style={caja ? { width: movil ? (i === 4 ? ancho - 28 : medidaDetalle) : (abierta ? caja.w - 52 : 0) } : undefined}
            >
              {detalle}
            </span>
            {movil && <i aria-hidden="true">+</i>}
          </button>
        );
      })}
      <div className={styles.muestras} ref={muestras} aria-hidden="true" inert>
        {motivos.map(([titulo, detalle]) => (
          <button type="button" key={titulo} className={className} tabIndex={-1}>
            {movil ? <b>{titulo}</b> : titulo}
            <span className={styles.detalle}>{detalle}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function PorQue() {
  return (
    <>
      <h2 className="h2">
        <em>Por qué</em>
        <Logo color="blanco" width={190} className={styles.logo} loading="lazy" unoptimized />
      </h2>
      <Motivos movil />
      <Motivos />
    </>
  );
}
