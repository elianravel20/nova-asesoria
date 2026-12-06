# Reglas del proyecto (seguir siempre)

El dueño no sabe programar: Claude hace todo (crear archivos, revisar, subir a GitHub y publicar).
Si algo lo tiene que hacer el dueño, explicarle exactamente qué y dónde, en pocos pasos y palabras simples.
Responder siempre corto y en español.

## Reglas de todas las páginas

- Solo HTML, CSS y JavaScript simples, sin nada que haya que instalar.
- Que se vea perfecta en el celular primero y también en la computadora.
- Que cargue rápido, con imágenes livianas.
- Todo en español, sin textos en inglés.
- Diseño limpio, profesional y simple, sin secciones de relleno.
- SEO básico: título, descripción y texto alternativo en las imágenes.
- Botón flotante de WhatsApp.
- Nunca datos personales reales: usar marcadores como +00 000 000 000 o correo@ejemplo.com.
- Al terminar: revisar que no haya errores, publicar y dar el link final con una lista corta de lo que se hizo.

## Datos de la página

Ficha completa: repositorio `sistema-web`, archivo `fichas/nova-asesoria.md`.

1. NEGOCIO
Nombre: Nova
Rubro: Asesoría contable
País: México
Nombre del repositorio: nova-asesoria

2. TÍTULO Y GANCHO
Título principal*: Tus impuestos en orden, sin estrés.
Subtítulo*: Te ayudamos con tus impuestos, tu facturación y el alta de tu negocio, explicado con palabras simples.
Texto del botón principal*: Pide información por WhatsApp

3. SECCIONES
Servicios: SÍ
Cómo trabajamos: NO
Opiniones de clientes: NO
Preguntas frecuentes: NO
Sobre nosotros: NO
Contacto con WhatsApp: SÍ

4. SERVICIOS*
- Declaraciones e impuestos: presentamos tus declaraciones a tiempo para que evites multas.
- Facturación electrónica: emitimos y revisamos tus facturas sin errores.
- Alta de empresa: te damos de alta en el SAT en el régimen que más te conviene.

8. COLORES*
Color principal: azul oscuro (#0b1f3a)
Color secundario: verde (#16a34a)
Color de fondo: blanco (#ffffff)
Estilo: moderno y confiable

9. WHATSAPP
Número de ejemplo: +00 000 000 000
Mensaje automático: Hola, quiero más información.

10. LIBERTAD
¿Puedes sugerir ideas extra? NO

## Dónde cambiar cosas

- WhatsApp (número y mensaje): `js/main.js`.
- Colores: las 3 variables al inicio de `css/estilos.css`.
- Textos: `index.html`.
