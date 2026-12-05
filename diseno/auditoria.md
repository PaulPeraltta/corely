# Corely · privacidad y auditoría de portada

## Implementación

- `/privacidad` es un borrador con el logo, las variables de marca y un enlace a la portada. Mientras siga marcado como borrador, la página pide a los buscadores que no la indexen. Explica qué pide el formulario, la finalidad, el correo alternativo disponible hoy, el envío previsto con Resend y el alojamiento en Vercel. El código revisado no configura cookies ni analítica. La revisión local dio cero cookies. [Ley 25.326 actualizada, arts. 6, 14 y 16](https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/actualizacion) · [Derechos y reclamos ante la AAIP](https://www.argentina.gob.ar/aaip/datospersonales/derechos).
- La portada tiene un enlace para saltar al contenido que aparece al enfocarlo, indicadores de foco de dos tonos y navegación con teclado que lleva el foco a los títulos de destino. Escape cierra el menú móvil y devuelve el foco a su botón. El menú cerrado queda fuera de la tabulación. El formulario móvil enfoca el título del paso al avanzar y retroceder. Su orden de tabulación sigue el orden visual de las acciones. Los campos tienen nombres accesibles y los errores se anuncian. Los controles de la portada identifican sus respuestas y el nombre de los botones de «Por qué Corely» y «Cómo trabajamos» se conserva al abrir el detalle.
- Los dos logos blancos al pie del recorrido comparten un PNG de 37.054 bytes. Se difiere esa descarga hasta acercarse a esa parte de la página. Los logos del encabezado conservan la carga temprana. En la compilación final, la carga inicial medida a 1440 px incluyó aproximadamente 154 KB de JS comprimido, 100 KB de fuentes WOFF2 y 8 KB de CSS comprimido. El HTML comprimido midió 9,5 KB. Fue una medición local de recursos, sin extrapolar a tiempos de producción.

## Verificación

- `npm run lint`, `npm run build` y `git diff --check` pasaron. Next.js prerenderizó ambas rutas.
- Portada en producción local por el puerto 3012. Capturas completas antes y después a 1440 × 900 y 390 × 844 CSS, en Chromium y con movimiento reducido para estabilizar el estado inicial. La referencia se compiló a partir de `4f4db3a`. A 1440 px los PNG son idénticos. A 390 px se mantuvieron todas las medidas y varió un solo píxel de 10.603.320, en un nivel de dos canales RGB.
- Probé Tab, Enter y Escape, el salto al contenido, un enlace del menú, el foco visible en escritorio, la validación del formulario y la navegación entre pasos en móvil. Revisé la jerarquía h1–h3 y los nombres accesibles con el árbol de accesibilidad de Chromium. Verifiqué el enlace a `/privacidad` desde el pie, la vuelta a la portada y que el error de envío sigue ofreciendo el enlace al correo correcto.

## Datos a confirmar antes de publicar

- Identidad o razón social de quien es responsable de los datos, CUIT y domicilio.
- Plazo o criterio de conservación de las consultas.
- Servicio de correo definitivo y flujo de datos una vez conectado. El envío desde la web todavía depende del trabajo de integración. Confirmar el texto del borrador y retirar su marca y la directiva de no indexar al aprobarlo.

## Cambios que requieren aprobación del diseño

- Subir el contraste del texto atenuado de la línea de «Cómo trabajamos» en móvil. Con texto negro al 40 % sobre crema, el contraste es aproximadamente 2,84:1. El texto normal necesita 4,5:1 y el grande 3:1. También conviene revisar el tramo vacío del indicador de avance en escritorio (1,51:1 entre violetas) y los segmentos pendientes del formulario (1,35:1) si deben comunicar el estado por sí solos. Blanco sobre violeta da 5,43:1 y violeta sobre crema, 5,12:1. [WCAG 2.2](https://www.w3.org/TR/WCAG22/#contrast-minimum).
- Dar un control para pausar la cinta y la rotación automática de «¿Te suena alguna?» y «Cómo trabajamos». Con movimiento reducido, CSS desactiva las animaciones y las rotaciones se detienen desde el inicio. «¿Te suena alguna?» aún puede ejecutar un desplazamiento suave correctivo al abrir un elemento en móvil. Falta aplicar el cambio de preferencia en vivo en los componentes que solo lo consultan al montarse, como la cinta y el contador de trabajos. [WCAG 2.2](https://www.w3.org/TR/WCAG22/#pause-stop-hide).
- Sustituir los marcos «Captura del sitio» por los materiales aprobados.
