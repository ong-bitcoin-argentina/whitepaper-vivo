# El Whitepaper Vivo

Guía didáctica e interactiva al white paper de Bitcoin (Satoshi Nakamoto, 2008), propuesta para [Bitcoin.ar](https://bitcoin.ar). Recorre los 12 capítulos del documento con explicaciones simples, un diccionario de palabras nuevas, laboratorios para probar y fuentes del archivo de Satoshi.

Principio editorial: **rigor técnico, rigor de contenido y simpatía en el diálogo.**

## Cómo verlo

Es un sitio estático: no necesita compilación, dependencias ni backend.

- **Local:** desde esta carpeta, `python3 -m http.server 8000` y abrir http://localhost:8000.
- **Publicado:** copiar todo el contenido de esta carpeta a cualquier servidor estático (por ejemplo GitHub Pages). Usar HTTPS: los laboratorios calculan SHA-256 con Web Crypto, que lo requiere.

## Archivos

- `index.html`: estructura y estilos (paleta y tipografías del Mediakit de Bitcoin.ar: Space Grotesk e Inter).
- `content.js`: los 12 capítulos. Cada uno tiene: la idea, el problema que resuelve, cómo funciona paso a paso, un caso contado de punta a punta, por qué funciona, errores comunes, de 2008 a hoy y una pregunta para pensar.
- `sources.js`: el archivo de Satoshi curado y las 8 referencias del paper con enlaces verificados (`references.js`). Cada entrada es un correo o post concreto, leído antes de incluirlo, con enlace directo, interlocutor, qué se discute, por qué importa para el capítulo y una cita textual breve con traducción propia.
- `sato.js`: Sato, el honey badger de Bitcoin.ar, acompaña cada capítulo (comentario inicial, "Sato te avisa" y preguntas para profundizar en su GPT). El enlace al GPT está en una sola línea (`SATO.gpt`): si OpenAI discontinúa los GPT, se cambia ahí o se deja vacío para ocultar los botones.
- `videos.js` y `videos/`: un video animado en 2D por capítulo (MP4 de 1920×1080, entre 30 y 50 segundos, con voz y con el texto en pantalla), su imagen de portada y la transcripción. El dibujo está en `videos/fuente/`: `motor.js` tiene los personajes y las piezas, y `capitulos-*.js` las escenas y los textos. Para regenerar, desde `videos/fuente/`: `node render.js 1 2 3` (necesita Playwright y ffmpeg), copiar lo que queda en `out/` a `videos/` y, si cambió un texto, actualizarlo también en `videos.js`. Eso deja el video mudo; para la versión con voz: `node voz.js 1`, que usa `voz/NN.mp3` (la narración) y `voz/NN.json` (inicio y fin de cada frase, medidos en el silencio real del audio) y adapta el ritmo del dibujo. La voz es Andrea, de ElevenLabs, con el plan gratuito: no permite uso comercial y exige el crédito en el título del video ("Voz gracias a 11.ai").
- `app.js`: navegación, progreso de lectura, diccionario de palabras nuevas, el archivo con buscador y un laboratorio interactivo por capítulo (doble gasto en la red, cadena de hashes, prueba de trabajo, bifurcación, emisión, árbol de Merkle, prueba SPV, armado de transacciones, privacidad y la calculadora de la sección 11 traducida del código en C del paper).

## Estado del contenido

- Las explicaciones son paráfrasis editoriales y no reemplazan al [documento original](https://bitcoin.org/bitcoin.pdf).
- Las definiciones del diccionario y los textos de guía de los laboratorios están pendientes de revisión técnica.
- Fuentes: se indexaron los 39 correos y 543 posts de foro de Satoshi en el Satoshi Nakamoto Institute (SNI), se leyeron 59 candidatos y se eligieron 39. Las citas son textuales del original en inglés tal como aparece en el SNI (licencia CC BY-SA 4.0); las traducciones son editoriales. Cuando el SNI no muestra el nombre del interlocutor, no se lo atribuye.
- Para sumar una fuente: leerla entera, completar todos los campos de `sources.js` y no publicar citas sin copiarlas del original.
- La marca textual es provisional: reemplazarla por el logo oficial del Mediakit.
- El sitio no recopila datos. El progreso de lectura se guarda solo en el navegador de cada persona.

## Compartir

`og-image.png` (1200×630) es la vista previa que muestran WhatsApp y otras redes al compartir el enlace; `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` e `icon-512.png` son los íconos. Las etiquetas `og:` de `index.html` usan la URL absoluta de GitHub Pages: si el sitio se muda de dominio, hay que actualizarlas.
