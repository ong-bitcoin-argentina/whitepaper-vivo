/*
  Sato, el honey badger de Bitcoin.ar, acompaña la lectura.
  - SATO.art: la ilustración oficial en vectores (va dentro del código, así carga siempre).
    El globo de diálogo nace del hocico: la unión entre cuello y cuerpo funciona como piquito.
  - SATO.chapters[i].dice: lo que Sato comenta al abrir cada capítulo (texto editorial, no es cita de Satoshi).
*/
const SATO={
// Ilustración vectorial oficial de Sato (honey-badger, Bitcoin.ar). Coordenadas originales: 1920x1080.
art:'<path class="w" d="M 1342.7 476.3 L 1342.7 694.8 L 675.2 694.9 C 602.7 694.9 539.5 649.5 506.6 582.5 L 633.1 476.3 Z"/><path class="k" d="M 1342.7 476.3 L 1412.2 476.3 C 1514.1 476.3 1596.8 559 1596.8 661 L 1596.8 694.8 L 1342.7 694.8 Z"/><path class="k" d="M 620.1 184.6 C 618.8 254.9 567.9 312.4 506.6 312.4 L 506.6 582.5 L 691.7 427.2 C 763.5 366.9 805.2 278.2 806 184.6 Z"/><path class="k" d="M 691.6 427.3 L 633.1 476.3 L 1342.7 476.3 L 1342.7 427.3 Z"/><path class="w" d="M 664.5 265.6 C 664.5 281.1 677.1 293.7 692.6 293.7 C 708.1 293.7 720.7 281.1 720.7 265.6 C 720.7 250 708.1 237.5 692.6 237.5 C 677.1 237.5 664.5 250 664.5 265.6"/><path class="k" d="M 375.5 692.5 L 324.2 692.5 L 324.2 363.6 C 324.2 236.6 427.5 133.3 554.4 133.3 L 620.1 133.3 L 620.1 184.6 L 554.4 184.6 C 455.8 184.6 375.5 264.9 375.5 363.6 Z"/><path class="k" d="M 506.6 582.5 L 375.5 692.5 L 375.4 945.8 L 471.6 945.8 L 625.8 804.9 L 625.8 945.8 L 749.7 945.8 L 903.8 804.9 L 903.8 945.8 L 1035 945.8 L 1189.1 804.9 L 1189.1 945.8 L 1342.7 945.8 L 1342.7 694.8 L 675.2 694.9 C 602.7 694.9 539.5 649.5 506.6 582.5"/><path class="w" d="M 375.5 363.6 L 375.5 692.5 L 506.6 582.5 L 506.6 312.4 C 567.9 312.4 618.8 255 620.1 184.6 L 554.4 184.6 C 455.8 184.6 375.5 264.9 375.5 363.6 M 620.1 181.9 L 620.1 182.2 C 620.1 182.1 620.1 182 620.1 181.9 Z"/>',
chapters:[
{dice:'¡Arrancamos! El paper entero sale de una pregunta: ¿cómo le pago a alguien por internet sin pedirle permiso a nadie? Quedate con esa, que todo lo demás la responde.'},
{dice:'Una moneda acá no es un objeto: es una cadena de firmas. Cada dueño firma el paso al siguiente. Lo difícil no es firmar, es saber que nadie la gastó antes. Ahí está el doble gasto.'},
{dice:'Pensalo como un sello en el tiempo: cada bloque lleva la huella del anterior. Si tocás algo del pasado, se rompen todas las huellas que vienen después. Probalo en el laboratorio de abajo.'},
{dice:'Minar no es resolver un acertijo inteligente, es tirar los dados miles de millones de veces hasta que salga un número chico. Lo valioso es que cuesta mucho encontrarlo y nada comprobarlo.'},
{dice:'La red no tiene jefe. Cada nodo escucha, valida y pasa la información. Si dos bloques aparecen a la vez, nadie vota: gana la rama que sigue creciendo.'},
{dice:'Acá está la jugada más linda del paper: al que tiene mucho poder de cómputo le conviene más minar honesto que atacar. Las reglas le pagan por cuidar el sistema.'},
{dice:'Un bloque puede guardar solo la raíz de su árbol de Merkle y aun así probar qué transacciones tiene. Es como guardar el resumen sin perder la posibilidad de demostrar el detalle.'},
{dice:'No hace falta bajarse toda la cadena para chequear que te pagaron. Con los encabezados y una prueba corta alcanza. Eso sí: es confiar un poco más en la red que validar todo vos.'},
{dice:'Las monedas no se parten como una pizza: se gastan enteras y vuelve el vuelto a una salida nueva. Lo que sobra entre entradas y salidas es la comisión del minero.'},
{dice:'Bitcoin es como un libro público con seudónimos. Todos ven los movimientos, pero no quién está detrás. Un consejo de amigo: no reutilices direcciones.'},
{dice:'Acá vienen los números, pero tranqui: la idea es simple. Un atacante que va atrás tiene que alcanzar a una cadena que no para de crecer. Con cada bloque que pasa, alcanzarla es muchísimo menos probable.'},
{dice:'¡Llegaste! En nueve páginas: sin intermediarios, sin identidades, sin jefe. Solo reglas que cualquiera puede verificar. Lo que vino después lo construimos entre todos.'}
]};
