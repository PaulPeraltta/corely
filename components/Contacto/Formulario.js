'use client';

import { useEffect, useRef, useState } from 'react';
import { enviarConsulta } from '@/lib/enviarConsulta';
import styles from './Contacto.module.css';

const opciones = ['marketing', 'una web', 'las dos', 'no sé todavía'];
const ayudaNegocio = 'Si todavía no tiene nombre, contanos de qué se trata.';
const avisoFalla = 'Tus respuestas siguen acá. Revisá tu conexión y probá de nuevo.';
const porEmail = 'Si vuelve a fallar, escribinos por email.';
const pasos = [
  { campo: 'nombre', titulo: 'Hola, soy…', etiqueta: 'Tu nombre', placeholder: 'tu nombre', autoComplete: 'name' },
  { campo: 'negocio', titulo: 'Mi negocio se llama…', etiqueta: 'Tu negocio o proyecto', placeholder: 'nombre de tu negocio', autoComplete: 'organization' },
  { campo: 'necesidad', titulo: 'Necesito…', etiqueta: 'Qué necesitás' },
  { campo: 'email', titulo: 'Mi email es…', etiqueta: 'Tu email', placeholder: 'nombre@ejemplo.com', autoComplete: 'email', type: 'email' },
  { campo: 'mensaje', titulo: 'Me gustaría mejorar…', etiqueta: 'Me gustaría mejorar (opcional)', placeholder: 'Opcional: que me encuentren, ordenar las redes…' },
];

const erroresVacio = {
  nombre: 'Completá tu nombre para seguir.',
  negocio: 'Completá el nombre de tu negocio para seguir.',
  necesidad: 'Elegí qué necesitás.',
  email: 'Completá tu email para seguir.',
};

function validar(campo, valor, movil) {
  if (campo === 'mensaje') return '';
  if (!valor) {
    if (!movil) return erroresVacio[campo];
    return campo === 'necesidad' ? 'Elegí una opción.' : 'Completá este dato para seguir.';
  }
  if (campo === 'email' && !/^\S+@\S+\.\S+$/.test(valor)) return 'Revisá el email: parece incompleto.';
  return '';
}

function correo({ nombre, negocio, necesidad, email, mensaje }) {
  const cuerpo = [
    ['Hola, soy', nombre],
    ['Mi negocio se llama', negocio],
    ['Necesito', necesidad],
    ['Mi email es', email],
    ['Me gustaría mejorar', mensaje],
  ].filter(([, valor]) => valor).map(([texto, valor]) => texto + ' ' + valor).join('\n');
  return 'mailto:studiocorely@gmail.com?subject=' + encodeURIComponent('Consulta desde la web') + '&body=' + encodeURIComponent(cuerpo);
}

function Anillo() {
  return <span className={styles.anillo} aria-hidden="true" />;
}

function Enviado() {
  return (
    <span className={styles.enviado}>
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12.5l5 5L20 6.5" />
      </svg>
      Enviado
    </span>
  );
}

export default function Formulario() {
  const [datos, setDatos] = useState({ nombre: '', negocio: '', necesidad: '', email: '', mensaje: '' });
  const [error, setError] = useState(null);
  const [paso, setPaso] = useState(0);
  const [atras, setAtras] = useState(false);
  const [estado, setEstado] = useState('inicial');
  const [enviando, setEnviando] = useState(false);
  const [enlaceCorreo, setEnlaceCorreo] = useState('');
  const [textoAvanzar, setTextoAvanzar] = useState('Siguiente');
  const campos = useRef({});
  const campoMovil = useRef(null);
  const tituloPaso = useRef(null);
  const enfocarPaso = useRef(false);
  const enviarEnCurso = useRef(false);
  const ultimoPaso = pasos.length - 1;
  const actual = pasos[paso];
  const fallo = estado === 'fallo';
  const enviado = estado === 'enviado';
  const destinoAvanzar = fallo ? 'Reintentar' : paso === ultimoPaso ? 'Enviar consulta' : 'Siguiente';

  useEffect(() => {
    if (!enviado) return;
    const timer = setTimeout(() => setEstado(anterior => anterior === 'enviado' ? 'inicial' : anterior), 4000);
    return () => clearTimeout(timer);
  }, [enviado]);

  useEffect(() => {
    if (destinoAvanzar === textoAvanzar) return;
    const animar = !fallo && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setTextoAvanzar(destinoAvanzar), animar ? 220 : 0);
    return () => clearTimeout(timer);
  }, [destinoAvanzar, fallo, textoAvanzar]);

  useEffect(() => {
    if (!enfocarPaso.current) return;
    enfocarPaso.current = false;
    tituloPaso.current?.focus({ preventScroll: true });
  }, [paso, estado]);

  function editar(campo, valor) {
    setDatos(anterior => ({ ...anterior, [campo]: valor }));
    setError(anterior => anterior?.campo === campo ? null : anterior);
  }

  async function enviar(evento, movil) {
    evento.preventDefault();
    if (enviarEnCurso.current) return;
    const trampa = evento.currentTarget.elements.sitio_web?.value ?? '';
    const limpios = Object.fromEntries(Object.entries(datos).map(([campo, valor]) => [campo, valor.trim()]));
    const camposValidar = movil ? [actual] : pasos;

    for (const { campo } of camposValidar) {
      const mensaje = validar(campo, limpios[campo], movil);
      if (mensaje) {
        setError({ campo, mensaje, movil });
        setEstado('inicial');
        const nodo = movil ? campoMovil.current : campos.current[campo];
        nodo?.focus();
        return;
      }
    }

    setError(null);
    if (movil && paso < ultimoPaso) {
      enfocarPaso.current = true;
      setAtras(false);
      setPaso(paso + 1);
      return;
    }

    enviarEnCurso.current = true;
    setEnviando(true);
    setEnlaceCorreo(correo(limpios));
    try {
      await enviarConsulta({ ...limpios, sitio_web: trampa });
      enfocarPaso.current = movil;
      setEstado(movil ? 'gracias' : 'enviado');
    } catch {
      setEstado('fallo');
    } finally {
      enviarEnCurso.current = false;
      setEnviando(false);
    }
  }

  function volver() {
    enfocarPaso.current = true;
    setAtras(true);
    setError(null);
    setPaso(i => i - 1);
  }

  function opcionesNecesidad(movil) {
    return opciones.map((opcion, i) => (
      <button
        key={opcion}
        type="button"
        className={movil ? styles.opcion : styles.elige}
        aria-pressed={datos.necesidad === opcion}
        ref={i === 0 ? nodo => {
          if (movil) campoMovil.current = nodo;
          else campos.current.necesidad = nodo;
        } : undefined}
        onClick={() => editar('necesidad', opcion)}
      >
        {opcion}
      </button>
    ));
  }

  function entradaEscritorio(indice) {
    const { campo, etiqueta, placeholder, type, autoComplete } = pasos[indice];
    const invalido = error?.campo === campo && !error.movil;
    return (
      <input
        className={styles.hueco}
        name={campo}
        aria-label={etiqueta}
        required
        aria-invalid={invalido || undefined}
        aria-describedby={[campo === 'negocio' && 'ayuda-negocio', invalido && 'error-consulta'].filter(Boolean).join(' ') || undefined}
        placeholder={placeholder}
        autoComplete={autoComplete}
        type={type}
        value={datos[campo]}
        onChange={evento => editar(campo, evento.target.value)}
        ref={nodo => { campos.current[campo] = nodo; }}
      />
    );
  }

  const errorMovil = error?.movil && error.campo === actual.campo;
  const propsMovil = {
    name: actual.campo,
    'aria-label': actual.etiqueta,
    'aria-invalid': errorMovil || undefined,
    'aria-describedby': [actual.campo === 'negocio' && 'ayuda-negocio-movil', errorMovil && 'error-consulta-movil'].filter(Boolean).join(' ') || undefined,
    placeholder: actual.placeholder,
    value: datos[actual.campo],
    onChange: evento => editar(actual.campo, evento.target.value),
    ref: campoMovil,
  };

  return (
    <>
      <form className={styles.escritorio} noValidate onSubmit={evento => enviar(evento, false)}>
        <input name="sitio_web" type="text" hidden tabIndex={-1} autoComplete="off" />
        <div className={styles.frase}>
          <div className={styles.renglon}>Hola, soy {entradaEscritorio(0)}<span>.</span></div>
          <div className={styles.renglon}>
            Mi negocio se llama {entradaEscritorio(1)}<span>.</span>
            <small className={styles.ayudaNegocio} id="ayuda-negocio">{ayudaNegocio}</small>
          </div>
          <div
            className={styles.renglon}
            role="group"
            aria-label="Qué necesitás"
            data-invalido={error?.campo === 'necesidad' && !error.movil}
            aria-describedby={error?.campo === 'necesidad' && !error.movil ? 'error-consulta' : undefined}
          >
            Necesito {opcionesNecesidad(false)}<span>.</span>
          </div>
          <div className={styles.renglon}>Mi email es {entradaEscritorio(3)}<span>.</span></div>
        </div>
        <textarea
          name="mensaje"
          aria-label={pasos[ultimoPaso].etiqueta}
          placeholder="Me gustaría mejorar… (opcional: que me encuentren, ordenar las redes…)"
          rows={3}
          className={styles.mas}
          value={datos.mensaje}
          onChange={evento => editar('mensaje', evento.target.value)}
        />
        <div className={styles.acciones}>
          <div className={styles.envio}>
            <button type="submit" className={`pill ${styles.enviar}`} data-btn="claro" disabled={enviando}>Enviar consulta</button>
            <span role="status">{enviado && <Enviado />}</span>
          </div>
          <span>O escribinos a studiocorely@gmail.com · @corely.studio</span>
        </div>
        {error && !error.movil && <p className={styles.errorEscritorio} id="error-consulta" role="alert">⚠ {error.mensaje}</p>}
        {fallo && (
          <div className={styles.falla} role="alert">
            <Anillo />
            <div>
              <b>No pudimos enviarlo</b>
              <p>{avisoFalla} {porEmail}</p>
            </div>
            <a href={enlaceCorreo} className={`pill ${styles.porEmail}`}>Por email</a>
            <button type="submit" className={`pill ${styles.reintentar}`} disabled={enviando}>Reintentar</button>
          </div>
        )}
      </form>
      <form className={styles.pasos} noValidate onSubmit={evento => enviar(evento, true)}>
        <input name="sitio_web" type="text" hidden tabIndex={-1} autoComplete="off" />
        <div className={styles.progreso} aria-hidden="true">
          {pasos.map(({ campo }, i) => <i key={campo} data-completo={i <= paso} />)}
        </div>
        <div className={styles.caja} data-atras={atras}>
          {fallo ? (
            <div className={styles.pantalla} role="alert">
              <Anillo />
              <h3>No pudimos enviarlo</h3>
              <p>{avisoFalla}</p>
              <p>{porEmail}</p>
            </div>
          ) : estado === 'gracias' ? (
            <div className={styles.pantalla}>
              <h3 tabIndex={-1} ref={tituloPaso}>¡Gracias!</h3>
              <p>Recibimos tu consulta y te escribimos a tu email.</p>
            </div>
          ) : (
            <div className={styles.pantalla} key={actual.campo}>
              <small id="consulta-paso">Paso {paso + 1} de {pasos.length}</small>
              <h3 tabIndex={-1} ref={tituloPaso} aria-describedby="consulta-paso">{actual.titulo}</h3>
              {actual.campo === 'necesidad' ? (
                <div
                  className={styles.opciones}
                  role="group"
                  aria-label={actual.etiqueta}
                  aria-describedby={errorMovil ? 'error-consulta-movil' : undefined}
                >
                  {opcionesNecesidad(true)}
                </div>
              ) : actual.campo === 'mensaje' ? (
                <textarea {...propsMovil} rows={3} />
              ) : (
                <input {...propsMovil} type={actual.type} autoComplete={actual.autoComplete} required />
              )}
              <div className={styles.errorMovil} id="error-consulta-movil" role="alert">{errorMovil && '⚠ ' + error.mensaje}</div>
              {actual.campo === 'negocio' && <p className={styles.ayudaMovil} id="ayuda-negocio-movil">{ayudaNegocio}</p>}
            </div>
          )}
        </div>
        {estado !== 'gracias' && (
          <>
            {fallo ? (
              <a href={enlaceCorreo} className={styles.volver}>Por email</a>
            ) : (
              <button type="button" className={styles.volver} data-oculto={paso === 0} inert={paso === 0} disabled={enviando} onClick={volver}>Volver</button>
            )}
            <button type="submit" className={styles.avanzar} data-cambia={textoAvanzar !== destinoAvanzar && !fallo} disabled={enviando}>
              {fallo ? 'Reintentar' : textoAvanzar}
            </button>
          </>
        )}
      </form>
    </>
  );
}
