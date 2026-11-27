import type { LandingBundle, LandingPage } from "../types";

const chrome = {
  htmlLang: "es",
  langName: "Español",
  tagline: "No es un cuadrado. Es un código.",
  openApp: "Abrir el generador",
  demoTitle: "Qué lleva dentro este código",
  faqTitle: "Lo esencial, en breve",
  guidesTitle: "Otras guías",
  hubTitle: "Guías de códigos QR y de barras",
  hubLede: "Guías prácticas: Wi-Fi para invitados, logo en el código, estático o dinámico, tipos de códigos de barras y marcado.",
  groupQr: "QR",
  groupBarcode: "Código de barras",
  filterAll: "Todos",
  footerNote: "Los códigos se generan enteramente en el navegador: las direcciones, las contraseñas y los importes no se envían a ninguna parte.",
  breadcrumbHome: "Generador de códigos QR",
  langSwitchLabel: "Idioma de la página",
  footerAuthor: "Qrix — generador de códigos QR",
};

const pages: LandingPage[] = [
  {
    slug: "codigo-qr-wifi",
    title: "Código QR para Wi-Fi: los invitados se conectan solos",
    description:
      "Cómo hacer un QR de Wi-Fi para que los invitados se conecten sin contraseña: el formato WIFI:, el escapado, la red oculta y los errores que rompen el código.",
    h1: "Código QR para Wi-Fi: los invitados se conectan sin la contraseña en un papelito",
    lede: "Basta con apuntar la cámara del móvil para que el sistema ofrezca conectarse a la red. Nadie dicta la contraseña, nadie la imprime en una pegatina y nadie la repite letra por letra.",
    demo: {
      value: "WIFI:T:WPA;S:Coffee Lab;P:espresso2026;;",
      label: "Tipo de cifrado, nombre de la red y contraseña: todo va dentro del código",
    },
    sections: [
      {
        heading: "Cómo funciona",
        paragraphs: [
          "Dentro del QR hay una cadena con formato WIFI: y cuatro campos: el tipo de cifrado (T), el nombre de la red (S), la contraseña (P) y el indicador de red oculta (H). El teléfono la interpreta y traslada los datos al diálogo de conexión del sistema. No hace falta ninguna aplicación ni conexión a internet: la información ya está dentro de la imagen.",
          "Por eso el código funciona para siempre: no remite a un sitio web, no depende de un alojamiento y no dejará de abrirse cuando cambies de proveedor. Solo puede estropearse físicamente: por el sol, el agua o una impresión demasiado pequeña.",
        ],
      },
      {
        heading: "Los caracteres que rompen el código",
        paragraphs: [
          "En el formato WIFI: los separadores son el punto y coma, los dos puntos, la coma, la barra invertida y las comillas dobles. Si la contraseña contiene alguno de ellos, hay que escaparlo con una barra invertida; de lo contrario el teléfono corta la contraseña en el separador y la conexión no se completa.",
          "En Qrix el escapado se aplica automáticamente según el estándar: una contraseña como `coffee;2026` no parte el código en dos. Lo mismo vale para los acentos y la eñe en el nombre de la red: se codifican en UTF-8 y los teléfonos los leen sin problema.",
        ],
      },
      {
        heading: "Dónde colocarlo",
        paragraphs: [
          "El mostrador de recepción, una mesa de la cafetería, la sala de reuniones, la red de invitados de casa para los amigos, la zona de espera de un salón. Conviene colgarlo junto a un enchufe o en un lugar visible cerca de la entrada, donde la persona ya tiene el móvil en la mano.",
          "Para artes gráficas, usa SVG: no se pixela al ampliarlo y se imprime en cualquier tamaño. Para una pantalla o un mensajero basta con PNG. El lado mínimo del código ronda los 2 centímetros impresos; por debajo, la cámara no distingue los módulos.",
        ],
      },
      {
        heading: "Lo que conviene tener en cuenta",
        paragraphs: [
          "El código QR no cifra la contraseña: cualquiera que lo vea obtiene acceso a la red. Así que no cuelgues el de la red principal: crea un SSID de invitados aparte, que puedas cambiar con un clic sin reconfigurar los equipos de trabajo.",
          "Y no des a la red de invitados acceso a los recursos locales: impresoras, NAS, cámaras. El QR resuelve lo de «conectarse rápido», no lo de «conectarse de forma segura».",
        ],
      },
    ],
    faq: [
      {
        q: "¿Hace falta internet para conectarse con este código?",
        a: "No. Los datos de la red van dentro del propio código y el teléfono no necesita descargar nada. La conexión a internet llega después de unirse a la red.",
      },
      {
        q: "¿Y si hay que cambiar la contraseña?",
        a: "Un código estático hay que volver a imprimirlo. Por eso la red de invitados se monta aparte: cambiar su contraseña sale más barato que rehacer los carteles de todo el local.",
      },
      {
        q: "¿Por qué la cámara ve el código pero no ofrece conectarse?",
        a: "Lo más frecuente es que falte el tipo de cifrado o que sea incorrecto. La segunda causa es un código demasiado pequeño o dañado: el teléfono lee la dirección, pero no interpreta la cadena WIFI:. Comprueba el código con un escáner antes de imprimir.",
      },
      {
        q: "¿Puedo hacer un solo código para varias redes?",
        a: "No: un código, una red. Para dos redes hacen falta dos códigos o una página de instrucciones con un enlace.",
      },
    ],
    cta: "Crear un código para Wi-Fi",
    ctaHref: "/?type=wifi",
  },
  {
    slug: "codigo-qr-con-logo",
    title: "Código QR con logo: la marca dentro del código",
    description:
      "Cómo hacer un QR con logo sin perder legibilidad: recortar módulos, la corrección de errores, el tamaño máximo del logo y el vector en SVG.",
    h1: "Código QR con logo: la marca dentro del código, no encima",
    lede: "El logo no va pegado encima: los módulos que quedan debajo se recortan, alrededor se deja un margen limpio y el código sigue leyéndose en el escáner.",
    demo: {
      value: "https://qr-ix.com/",
      label: "Enlace al generador: el logo se recorta de los módulos, no se superpone",
    },
    sections: [
      {
        heading: "Por qué no basta con superponer una imagen",
        paragraphs: [
          "Un código QR es una cuadrícula de módulos en la que cada cuadrado lleva bits de datos e información de servicio. Si tapas parte de los módulos con una imagen, pierdes datos. La corrección de errores ayuda: con el nivel H el código sobrevive a la pérdida de hasta el 30 % de la superficie, pero a ciegas es fácil cruzar el límite, sobre todo en enlaces cortos, donde hay menos módulos.",
          "Por eso lo de «poner el logo en el centro desde el editor» es una lotería. Unas veces se lee y otras no, y normalmente se descubre con la tirada ya impresa.",
        ],
      },
      {
        heading: "Cómo lo resuelve Qrix",
        paragraphs: [
          "Los módulos que quedan bajo el logo no se tapan: se recortan del código y el dibujo de alrededor se recalcula con un margen limpio. Si cambias el tamaño, el margen o el redondeo, la zona recortada se recalcula con ellos.",
          "Si el logo se hace demasiado grande para el nivel de corrección elegido, la interfaz avisa antes de exportar, no después. No es una garantía para todos los escáneres del mundo, pero elimina la forma más habitual de estropear un código.",
        ],
      },
      {
        heading: "Tamaño y corrección de errores",
        paragraphs: [
          "Mantén el logo en torno a un cuarto de la superficie del código y usa la corrección H. Mejor un logo con contraste y sin detalles finos: en una pantalla pequeña o en un escáner barato las líneas delgadas se funden.",
          "Comprueba siempre el código final en dos o tres móviles y con poca luz. Un código bonito que no se lee en la calle es solo una imagen.",
        ],
      },
      {
        heading: "El logo sigue siendo vector",
        paragraphs: [
          "Un logo en SVG se incrusta en el archivo con trazos reales, no como una capa de mapa de bits. En Figma e Illustrator ese código se abre como vector: se puede ampliar hasta el tamaño de un rótulo sin perder calidad.",
          "El logo se carga desde tu archivo y se procesa en el navegador: no viaja a ningún servidor. Esto importa si el logo contiene una marca aún sin publicar o derechos de terceros.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué tamaño puede tener el logo?",
        a: "El límite práctico ronda un cuarto de la superficie del código con corrección H. A partir de ahí crece el riesgo de que un escáner barato no dé con él, sobre todo si el enlace es corto.",
      },
      {
        q: "¿Hay que usar la corrección H obligatoriamente?",
        a: "En un código con logo, sí: es el mínimo razonable. H recupera hasta el 30 % de la superficie dañada; Q, hasta el 25 %.",
      },
      {
        q: "¿Puedo subir mi propio logo?",
        a: "Sí, en PNG o SVG de hasta 1 MB. El archivo se procesa localmente en el navegador y no se envía a ninguna parte.",
      },
      {
        q: "¿Qué hago si el código con logo no se lee?",
        a: "Reduce el logo, amplía los márgenes alrededor del código y sube la corrección a H. Si aun así falla, quita la forma decorativa de los módulos: también consume superficie.",
      },
    ],
    cta: "Añadir un logo al código",
    ctaHref: "/",
  },
  {
    slug: "codigo-qr-bitcoin",
    title: "Código QR para bitcoin: dirección, importe y etiqueta",
    description:
      "QR para cobrar en bitcoin según BIP-21: dirección, importe, etiqueta y mensaje. Cómo rellena el monedero el importe y por qué la precisión importa.",
    h1: "Código QR para bitcoin: dirección, importe y etiqueta con BIP-21",
    lede: "El monedero rellena la dirección y el importe por sí solo: quien paga no teclea la dirección a mano ni se equivoca en la cantidad de ceros.",
    demo: {
      value: "bitcoin:bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq?amount=0.015&label=Coffee%20Lab",
      label: "Dirección, importe de 0.015 BTC y etiqueta del destinatario, según el estándar BIP-21",
    },
    sections: [
      {
        heading: "Qué lleva dentro el código",
        paragraphs: [
          "Una solicitud de pago en bitcoin se describe con el estándar BIP-21: el esquema bitcoin:, la dirección y, tras el signo de interrogación, los parámetros. `amount` fija el importe, `label` el nombre del destinatario y `message` un texto libre que verá quien paga.",
          "El importe se indica en BTC como fracción decimal, no en satoshi. Es una fuente frecuente de confusión: un código montado «a ojo» pide un importe cien millones de veces mayor o menor.",
        ],
      },
      {
        heading: "La precisión del importe",
        paragraphs: [
          "0.015 BTC no se representa de forma exacta en coma flotante binaria, así que un cálculo ingenuo devuelve 0.01499999. En Qrix el importe se convierte mediante BigInt y al código llega exactamente lo que has introducido.",
          "En cripto esto no es pedantería: una diferencia de un satoshi significa que el monedero mostrará un importe distinto del acordado y el pago habrá que cuadrarlo a mano.",
        ],
      },
      {
        heading: "Cada red tiene su esquema",
        paragraphs: [
          "Bitcoin, Litecoin y Dogecoin usan BIP-21. Ethereum usa ERC-681, donde el importe se calcula en wei. Solana usa Solana Pay y TON su propio esquema en nanotonos. No hay una fórmula universal de «dirección e importe»: por eso los códigos de servicios que aplican una misma plantilla a todo a menudo no rellenan el importe.",
          "Qrix construye el esquema de cada red por separado y valida el formato de la dirección: base58, bech32, hex. En tokens como USDT al código solo va la dirección: la red y el contrato los deduce el monedero.",
        ],
      },
      {
        heading: "Qué no resuelve el QR",
        paragraphs: [
          "El código contiene una dirección y un importe, y nada más. Las claves privadas no entran en él y la firma no se puede falsificar a través de un QR. Tampoco protege frente a la sustitución de la dirección: quien tenga acceso a tu maquetación puede cambiar el código entero.",
          "Por eso los primeros y los últimos caracteres de la dirección se siguen comparando a ojo, y en importes grandes se verifica la dirección dentro del propio monedero. El QR quita las erratas, pero no sustituye la atención.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Se puede hacer un código sin importe?",
        a: "Sí. Así el monedero solo rellena la dirección y el importe lo escribe quien paga: viene bien para donaciones y propinas.",
      },
      {
        q: "¿Por qué el monedero abre la dirección pero no rellena el importe?",
        a: "Lo más probable es que el esquema no coincida con la red: por ejemplo, BIP-21 en una red que no lo admite, o un importe en satoshi en lugar de BTC.",
      },
      {
        q: "¿Es seguro publicar este código?",
        a: "Sí. En el código solo hay una dirección pública y un importe. Las claves privadas, la frase semilla y las contraseñas no entran nunca.",
      },
      {
        q: "¿Se admite Lightning?",
        a: "No. Los pagos relámpago usan un formato aparte, BOLT11; es otro esquema y un código de bitcoin normal no lo sustituye.",
      },
    ],
    cta: "Crear un código para bitcoin",
    ctaHref: "/?type=crypto&coin=btc",
  },
  {
    slug: "codigo-qr-svg",
    title: "Código QR en SVG: un vector para imprimir",
    description:
      "Por qué para imprimir conviene SVG y no PNG: un trazado vectorial en lugar de cientos de capas, agujeros reales en los marcadores y texto en contornos.",
    h1: "Código QR en SVG: un solo vector para imprimir y maquetar",
    lede: "Todo el código es un único trazado vectorial. En Figma e Illustrator es un solo objeto que se amplía hasta el tamaño de un rótulo sin perder calidad.",
    demo: {
      value: "https://example.com/poster",
      label: "Enlace para una maqueta impresa: el código sigue siendo vector a cualquier tamaño",
    },
    sections: [
      {
        heading: "Por qué no PNG",
        paragraphs: [
          "El PNG es un mapa de bits: una cuadrícula de píxeles de tamaño fijo. En pantalla se ve bien, pero al ampliarlo en una maqueta o al imprimirlo los bordes de los módulos se emborronan y los elementos pequeños se funden. El escáner necesita límites nítidos, no suavizado.",
          "Para una tarjeta de visita o un folleto suele bastar un PNG de 1000 píxeles. Para una lona, un rótulo o un envase hace falta un vector: si no, la imprenta rechazará el archivo o imprimirá un borrón.",
        ],
      },
      {
        heading: "Un solo trazado en lugar de cientos de capas",
        paragraphs: [
          "En la exportación de Qrix los módulos, los contornos de los marcadores y los núcleos se agrupan en un único elemento `path` con la regla de relleno `nonzero`. Los contornos interiores de los marcadores van en sentido antihorario y producen agujeros reales, no parches blancos.",
          "La diferencia práctica: en Illustrator y Figma ese archivo se abre como un solo objeto. Se puede pintar, escalar y colocar sobre la maqueta sin desmontar cientos de cuadrados sueltos.",
        ],
      },
      {
        heading: "Requisitos de impresión",
        paragraphs: [
          "Deja una zona de silencio alrededor del código: cuatro módulos como mínimo y mejor más. No imprimas sobre brillo, foil ni fondo oscuro: los reflejos y el poco contraste matan la lectura antes que los errores en los datos.",
          "El tamaño mínimo en papel ronda los 2 centímetros de lado, y para enlaces largos, más. Comprueba la maqueta en una impresora real y escanea desde la distancia a la que la gente lo va a escanear.",
        ],
      },
      {
        heading: "El pie de texto sigue siendo vector",
        paragraphs: [
          "Si activas el pie de texto bajo el código, el texto se convierte en contornos de su propia tipografía. En la maqueta no lo sustituirá una fuente del sistema ni se desplazará al abrirlo en otra máquina, que es justo lo que suele pasar con las capas de texto en archivos ajenos.",
          "El pie queda fuera de la zona de silencio del símbolo, así que según el estándar no afecta a la lectura.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué resolución debe tener entonces el PNG?",
        a: "Para imprimir, no bajes de 1000 píxeles de lado y comprueba el tamaño físico: 300 dpi para 5 centímetros son unos 590 píxeles.",
      },
      {
        q: "¿Se puede obtener CMYK?",
        a: "El SVG guarda el color en RGB. Para la imprenta, convierte en la maqueta o al exportar a PDF: mejor hacer la conversión una sola vez y comprobarla en una prueba de impresión.",
      },
      {
        q: "¿Hace falta sangrado?",
        a: "Si el código queda cerca del borde, sí: añade sangrado en la maqueta. Pero conviene mantener el código lejos de la línea de corte para que no lo recorten.",
      },
      {
        q: "¿Sirve el SVG para bordado o grabado?",
        a: "Para grabado suele servir si los contornos son nítidos. Para bordado hace falta otra preparación: los módulos finos se pierden en la puntada, así que conviene ampliar el código y simplificar la forma.",
      },
    ],
    cta: "Descargar el código en SVG",
    ctaHref: "/",
  },
  {
    slug: "istoriya-qr-kodov",
    title: "Historia del código QR: del almacén de piezas al menú del café",
    description:
      "Cómo Denso Wave inventó el código QR en 1994: por qué lo necesitaban las fábricas, qué tiene que ver el juego de go y por qué se extendió tan rápido.",
    h1: "Historia del código QR: del almacén de piezas al menú del café",
    lede: "El código QR no se inventó para la publicidad. Nació en una fábrica para leer piezas en la cadena más rápido — y treinta años después acabó en las mesas de los cafés.",
    demo: {
      value: "Quick Response - Denso Wave, 1994",
      label: "La primera línea que merecía ir dentro de un código",
    },
    sections: [
      {
        heading: "El problema que lo puso en marcha",
        paragraphs: [
          "A principios de los noventa, las piezas de Denso —fabricante de componentes para automóviles— llevaban códigos de barras lineales corrientes. Un código contenía poco: una referencia, a veces un lote. El personal de almacén escaneaba varias etiquetas seguidas, y en una cadena cada segundo extra se multiplica por miles de operaciones al día.",
          "Hacía falta un código con más datos y lectura más rápida, y desde cualquier ángulo: el operario pasa el lector sobre la pieza en vez de apuntar a una franja recta. Un código de barras lineal no puede hacerlo: codifica solo a lo ancho, en una línea.",
        ],
      },
      {
        heading: "Del tablero de go a una rejilla de módulos",
        paragraphs: [
          "El equipo lo dirigía Masahiro Hara. Según su relato, la idea vino del tablero de go: la posición de las piedras en una rejilla se puede codificar con tanta densidad como las casillas blancas y negras. Así, una matriz bidimensional de módulos sustituyó a una fila de barras.",
          "Para que el código se lea en cualquier posición, se colocaron tres cuadrados de localización en las esquinas: los mismos tres cuadrados con los que una cámara encuentra el código y entiende su giro. El lector se orienta por ellos, así que el código puede estar de lado, al revés o torcido: basta con que se vean las tres marcas.",
          "El nombre Quick Response —«respuesta rápida»— reflejaba el requisito principal: el código debía reconocerse bastante más rápido que un código de barras. El primer prototipo funcional apareció en 1994.",
        ],
      },
      {
        heading: "Un estándar que nadie encerró",
        paragraphs: [
          "En 1999 el código entró en la norma japonesa JIS X 0510 y en 2000 en la ISO/IEC 18004. La especificación fija versiones de 21×21 a 177×177 módulos, cuatro niveles de corrección de errores y las reglas para codificar texto, dígitos y bytes.",
          "La corrección de errores es una razón aparte de su éxito. La redundancia va de fábrica: en el nivel H se puede perder hasta el 30 % del área y el mensaje sigue leyéndose. Por eso un logo en el centro, una etiqueta gastada o un reflejo normalmente no matan el código.",
          "Denso Wave tenía una patente, pero nunca cobró regalías y publicó la especificación. Esa apertura hizo que el QR fuera común: cualquiera podía fabricar lectores y generadores sin pedir permiso.",
        ],
      },
      {
        heading: "Cómo el código salió de la fábrica",
        paragraphs: [
          "El QR se impuso primero en Japón: tarjetas de visita, billetes, envases, y teléfonos con cámara que aprendieron a leerlo antes que en otros sitios. En el resto del mundo siguió siendo exótico mucho tiempo: hacía falta un lector y luego una aplicación aparte.",
          "El punto de inflexión llegó cuando las cámaras de los móviles empezaron a leerlo solas: en 2017 el escáner apareció dentro de la cámara de iOS 11, y Android ofreció lo mismo con los servicios de Google. Después, la pandemia de 2020 volvió cotidiano el QR: menús, accesos, pagos, tarjetas de embarque.",
          "El código en sí apenas ha cambiado: lo que cambió es lo de alrededor. Llegaron los códigos dinámicos con un enlace editable tras la impresión y las estadísticas de escaneos. La matriz sigue siendo la misma rejilla que se inventó para un almacén.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Quién inventó el código QR y cuándo?",
        a: "El equipo de Denso Wave dirigido por Masahiro Hara, en 1994. El encargo era industrial: leer los datos de las piezas en fábrica más rápido y con más fiabilidad.",
      },
      {
        q: "¿Por qué se llama Quick Response?",
        a: "Literalmente «respuesta rápida»: el código debía sustituir al código de barras, más lento de leer y con menos capacidad.",
      },
      {
        q: "¿El código QR es un estándar abierto?",
        a: "Sí. La especificación está publicada y fijada en ISO/IEC 18004, y Denso Wave no cobra regalías por la tecnología.",
      },
      {
        q: "¿Es cierto que un código parcialmente tapado se sigue leyendo?",
        a: "Sí, gracias a la corrección de errores. En el nivel H puede faltar hasta el 30 % del área y el código se lee igual — de ahí los logos en el centro.",
      },
    ],
    cta: "Crear mi código QR",
    ctaHref: "/",
  },
  {
    slug: "staticheskie-i-dinamicheskie-qr",
    title: "QR estático o dinámico: diferencias y cómo elegir",
    description:
      "En qué se diferencian un QR estático y uno dinámico: qué llevan dentro, si se puede cambiar el enlace tras imprimir, de dónde salen las estadísticas y qué cuesta la flexibilidad.",
    h1: "QR estático o dinámico: diferencias y cómo elegir",
    lede: "Uno lleva los datos dentro y el otro una dirección corta. De ahí sale todo: si se puede cambiar el contenido tras imprimir, si hace falta un servidor y qué pasa si el servicio cierra.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "Una dirección corta: detrás se esconde un enlace editable",
    },
    sections: [
      {
        heading: "Qué lleva dentro el código",
        paragraphs: [
          "Un código estático lleva los datos: la dirección de un sitio, un texto, una cadena Wi-Fi, un teléfono. El móvil lee la matriz y obtiene el valor al instante, sin intermediarios. Se puede imprimir en una caja, meter en un PDF y olvidarse: funciona mientras la imagen se lea.",
          "Un código dinámico lleva una dirección corta del tipo qr-ix.com/d/abc123. El móvil abre esa dirección, el servidor mira qué hay guardado ahora en el código y manda a la persona más allá, al nuevo enlace. La matriz no cambia; la respuesta del servidor sí.",
          "De ahí la consecuencia principal: un código estático no se puede reprogramar. Si el enlace caduca, hay que imprimir otra tirada. Uno dinámico se edita tantas veces como haga falta, mientras viva el registro en el servidor.",
        ],
      },
      {
        heading: "Qué se puede y qué no",
        paragraphs: [
          "Un código dinámico aporta dos cosas que el estático no tiene: cambiar el contenido tras imprimir y estadísticas de escaneos. Se ve cuántas veces se escaneó, qué días, desde qué países y en qué dispositivos. Eso permite comparar dos locales o dos tiradas sin tocar el diseño.",
          "Pero la flexibilidad solo afecta al enlace. Si el código debe llevar datos y no una dirección —Wi-Fi, una cadena de pago Bitcoin, una vCard—, lo dinámico no tiene sentido: el móvil espera esos datos dentro del código, no una página que los muestre. Ese código sigue siendo estático con cualquier servicio.",
          "La regla honesta es sencilla: se hace dinámico lo que una persona abre como enlace. Todo lo demás es estático, y no es una limitación sino una propiedad del formato.",
        ],
      },
      {
        heading: "Cuánto cuesta la flexibilidad",
        paragraphs: [
          "Un código dinámico depende de un servidor. Mientras el servicio viva, el enlace cambia y las estadísticas se acumulan. Si el servicio cierra, todos los códigos impresos de la tirada dejan de llevar a ningún sitio: la matriz sigue en la caja, pero no hay respuesta detrás. Es el riesgo principal, y conviene tenerlo presente al elegir servicio para un envase que debe durar años.",
          "También hay un coste de privacidad: un código estático no toca la red, uno dinámico sabe que lo escanearon. Un buen servicio recoge poco: cuenta con un hash de IP y día, no guarda direcciones crudas ni pone cookies. Pero el hecho del escaneo pasa por un servidor.",
          "Y el tercer coste es el modo sin conexión. Un código estático se lee en un avión, en una mina o en un sótano: los datos ya están en la imagen. Uno dinámico sin red abrirá la página del navegador, pero la redirección no ocurrirá.",
        ],
      },
      {
        heading: "Cómo elegir",
        paragraphs: [
          "Elige estático si el contenido no va a cambiar: dirección del sitio, Wi-Fi para invitados, contacto en una tarjeta, número en un envase, instrucciones. Es más barato, más fiable e independiente de servidores ajenos.",
          "Elige dinámico si el contenido puede cambiar, necesitas estadísticas o varios códigos comparten un destino: menú de café, campaña en un folleto, promo en un envase, un enlace en una publicación que quieras redirigir después.",
          "También hay un término medio: imprimir un código estático que apunte a tu propia página de redirección. Así controlas tú la vida del enlace, mientras viva tu dominio.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Se puede convertir un código estático en dinámico?",
        a: "No. Los datos ya están fijados en la matriz, el código antiguo seguirá llevando al mismo sitio. Solo un código recién impreso puede ser dinámico.",
      },
      {
        q: "¿Qué pasa con un código dinámico si el servicio cierra?",
        a: "El código deja de funcionar: la matriz apunta al dominio del servicio y sin respuesta no hay redirección. Para envases duraderos conviene elegir un servicio de confianza o mantener la redirección en tu dominio.",
      },
      {
        q: "¿Los códigos dinámicos cuentan escaneos sin cookies?",
        a: "Sí. Basta con contar el hecho de la visita: día, país y tipo de dispositivo. Qrix no guarda IPs crudas ni pone cookies: un contador no las necesita.",
      },
      {
        q: "¿Por qué el Wi-Fi y las cripto no pueden ser dinámicos?",
        a: "El móvil espera los datos dentro del código: una cadena WIFI: con la contraseña o una URI de pago. Un enlace a una página no conecta a una red ni rellena una dirección de cartera.",
      },
    ],
    cta: "Crear un código QR",
    ctaHref: "/",
  },
  {
    slug: "dlya-chego-eshe-nuzhny-qr-kody",
    title: "Para qué más sirven los códigos QR: 20 usos",
    description:
      "Un código QR no es solo un enlace a una web. Wi-Fi para invitados, tarjeta de visita, menú, inventario, carteles de museo y una docena de tareas donde ahorra tiempo.",
    h1: "Para qué más sirven los códigos QR: 20 usos",
    lede: "Casi siempre un QR lleva a una web. El formato sabe hacer más: conectar a una red, guardar un contacto, abrir un manual, etiquetar equipo o contar la historia de una pieza de museo.",
    demo: {
      value: "20 usos: menú, Wi-Fi, tarjeta, entrada, stock",
      label: "Texto plano: un código también puede llevar un mensaje",
    },
    sections: [
      {
        heading: "Casa y día a día",
        paragraphs: [
          "El Wi-Fi de invitados en la nevera es el caso más claro: nadie deletrea la contraseña, el invitado apunta y se conecta. Al lado, una tarjeta vCard: el contacto entra en el teléfono con un toque, sin teclear números.",
          "Electrodomésticos: un código en la lavadora o la cafetera abre el manual o la página de consumibles. Una estantería de herramientas, una caja de luces de Navidad, un cajón de documentos: una etiqueta dice qué hay dentro sin abrirlo.",
          "Plantas de interior: un código por maceta con el nombre, el riego y la fecha del trasplante. Una maleta con código en el asa: si se pierde, quien la encuentre tiene dónde escribir, y tu teléfono no queda a la vista.",
        ],
      },
      {
        heading: "Comercio y empresa",
        paragraphs: [
          "Menú, pago, reseñas y fidelidad son el equipo básico de cafés y salones. Un código en la mesa sustituye la pila de cartas plastificadas, uno en caja abre la página de reseñas, uno en el escaparate lleva a la ficha del producto con tallas y stock.",
          "Promo en el envase: alguien fotografía el código de la caja y llega a la oferta. Aquí es donde importa la diferencia entre estático y dinámico: un código estático nunca sabrá que la campaña terminó.",
          "Eventos: acreditación del participante, programa del congreso, enlace para contactar con la organización, un QR en la diapositiva en lugar de una dirección larga que nadie va a teclear.",
        ],
      },
      {
        heading: "Producción y almacén",
        paragraphs: [
          "Inventario: un código en la máquina, la estantería o la caja abre la ficha del objeto: número de serie, responsable, historial de reparaciones. Se escanea en la nave, donde abrir un portátil no tiene sentido.",
          "Listas y rondas: un código en el armario o el punto de servicio abre el formulario de inspección y la persona marca en el sitio. Más simple que una hoja de papel que se pierde.",
          "Logística: líneas del albarán, direcciones, números de contenedor. En el almacén mandan los códigos de barras y DataMatrix, pero el QR ayuda cuando hace falta más dato o texto legible.",
        ],
      },
      {
        heading: "Ciudad, cultura y estudios",
        paragraphs: [
          "Carteles de museo: un código junto a la pieza abre la audioguía o una página con su historia, en varios idiomas. Señales de ciudad, paradas, monumentos: el mismo truco.",
          "Educación: enlaces a materiales en el libro o en la hoja, un QR en la pizarra en lugar de una dirección larga, códigos en la biblioteca en lugar de un formulario.",
          "Donde el código no sirve: en marcha, a oscuras, en una pegatina pequeña vista de lejos. Si teclear la dirección es más fácil que apuntar con la cámara, el código no ayuda.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puede un solo código cubrir varias tareas?",
        a: "Un código lleva un valor. Si hay varias tareas, el código lleva a una página central con enlaces, lo que exige servidor y, casi siempre, un código dinámico.",
      },
      {
        q: "¿Hace falta QR en el menú si hay camarero?",
        a: "Es una cuestión de comodidad, no de ideología. El código ayuda cuando hay mucha gente, la carta cambia a menudo o quieres mostrar fotos e ingredientes. Si el camarero es más rápido, que siga el camarero.",
      },
      {
        q: "¿Funciona sin internet?",
        a: "El estático sí: los datos están en la imagen y leerlo no necesita red. El dinámico abrirá su página solo con conexión.",
      },
      {
        q: "¿Se puede guardar un importe o una contraseña?",
        a: "Técnicamente sí, pero sirve de poco: quien ve el código obtiene el valor. No metas contraseñas ni importes: el código no cifra.",
      },
    ],
    cta: "Crear mi código",
    ctaHref: "/",
  },
  {
    slug: "tipy-shtrih-kodov",
    group: "barcode",
    title: "Tipos de códigos de barras: EAN, Code 128, ITF y su uso",
    description:
      "Los códigos de barras lineales que conviene conocer: EAN-13 y UPC para comercio, Code 128 y Code 39 para almacén, ITF-14 para cajas y algunos formatos especiales.",
    h1: "Tipos de códigos de barras: EAN, Code 128, ITF y su uso",
    lede: "El código de barras no es un estándar sino una docena. El formato decide qué caracteres caben, cuántos datos entran y si una caja cualquiera lo va a leer.",
    demo: {
      value: "460123456789",
      kind: "barcode",
      format: "EAN13",
      label: "EAN-13: doce dígitos más el dígito de control que calcula el codificador",
    },
    sections: [
      {
        heading: "Por qué hay tantos formatos",
        paragraphs: [
          "Un código lineal guarda los datos en el ancho de las barras: cuantos más caracteres, más largo el código. Por eso cada formato tiene su alfabeto y su oficio: un número de artículo de trece dígitos no es lo mismo que un número de serie con letras y guiones.",
          "Los formatos se diferencian en tres cosas: el juego de caracteres (solo dígitos o todo ASCII), la detección de errores (dígito de control obligatorio o no) y la densidad. Cuanto más denso el código, más finas las barras y más exigente la impresión.",
        ],
      },
      {
        heading: "Códigos de comercio: EAN-13, EAN-8, UPC-A",
        paragraphs: [
          "EAN-13 es el estándar del comercio en casi todo el mundo salvo EE. UU. y Canadá, donde manda UPC-A. Sus trece dígitos se reparten en prefijo de país o registro, número de fabricante y número de artículo; el último es un dígito de control calculado con los doce primeros.",
          "EAN-8 existe donde el envase no deja sitio: cajas pequeñas, sticks, cosmética. UPC-A es la misma idea con doce dígitos para el mercado estadounidense; los lectores modernos leen ambos, pero una caja de EE. UU. espera UPC.",
          "Importante: el código de barras no contiene el precio. Codifica solo un identificador y la caja busca el precio en su base. No se «cambia el precio en el código» — ni hace falta.",
        ],
      },
      {
        heading: "Almacén y logística: Code 128, Code 39, ITF-14",
        paragraphs: [
          "Code 128 es el más compacto de los habituales: codifica todo ASCII, incluidas minúsculas y caracteres de control, lo que lo hace la opción para números de serie, direcciones y referencias internas. Suma de control obligatoria y longitud variable.",
          "Code 39 es antiguo y muy tolerante con la calidad de impresión: mayúsculas, dígitos y pocos símbolos, pero se lee incluso en una impresora barata y se comprueba a ojo. Se ve a menudo en etiquetas de inventario.",
          "ITF-14 es el código de la caja: catorce dígitos, barras anchas, pensado para leer a distancia y en condiciones sucias. Nunca se usa en caja — vive en el nivel del embalaje y el almacén.",
        ],
      },
      {
        heading: "Formatos especiales",
        paragraphs: [
          "Codabar aparece en bibliotecas, bancos de sangre y sistemas antiguos: dígitos y pocos símbolos, estructura muy simple. Code 93 es un pariente más denso de Code 39, presente en la industria.",
          "MSI sirve al inventario en algunos sectores, solo dígitos. Pharmacode es para envases farmacéuticos: un código numérico pequeño que no leen las cajas sino las líneas de producción.",
          "La regla corta: un producto de venta lleva EAN-13 o UPC según el país. El seguimiento interno lleva Code 128 o Code 39. Las cajas en un palé llevan ITF-14. Lo demás existe porque un sistema concreto lo exige.",
        ],
      },
    ],
    faq: [
      {
        q: "¿En qué se diferencian EAN-13 y UPC-A?",
        a: "EAN-13 tiene trece dígitos y es el estándar internacional del comercio. UPC-A tiene doce y sirve en EE. UU. y Canadá. Los lectores leen ambos, pero el sistema de caja puede esperar un formato concreto.",
      },
      {
        q: "¿Hace falta GS1 para imprimir códigos de barras?",
        a: "Vender en comercio exige un GTIN, que emite GS1. Para seguimiento interno, almacén o inventario puedes imprimir tus propios códigos con libertad, aunque no serán únicos a escala mundial.",
      },
      {
        q: "¿Por qué no se lee mi código de barras?",
        a: "Casi siempre por contraste, tamaño y zona de silencio: los márgenes deben quedar blancos. Tampoco se pueden estirar las barras de forma desigual: las proporciones del formato importan.",
      },
      {
        q: "¿Se pueden imprimir códigos de barras en casa?",
        a: "Sí, una impresora láser de 300 dpi basta para Code 128 y Code 39. Para EAN-13 hace falta más tamaño y comprobar con lector: los códigos de comercio son sensibles a la geometría.",
      },
    ],
    cta: "Crear un código de barras",
    ctaHref: "/barcode",
  },
  {
    slug: "kak-sozdat-shtrih-kod",
    group: "barcode",
    title: "Cómo hacer un código de barras: paso a paso",
    description:
      "Del formato a la prueba con lector: cómo hacer un código de barras, qué tamaño elegir, de dónde salen los datos y por qué a veces no se lee a la primera.",
    h1: "Cómo hacer un código de barras: paso a paso",
    lede: "Un código de barras se hace en cinco minutos si antes decides tres cosas: qué formato necesitas, qué datos codificas y sobre qué se va a imprimir.",
    demo: {
      value: "QRIX-2026-001",
      kind: "barcode",
      format: "CODE128",
      label: "Code 128: letras, dígitos y guiones para referencias internas",
    },
    sections: [
      {
        heading: "Paso 1. Saber quién lee el código",
        paragraphs: [
          "Eso decide el formato. Si el producto va a comercio, hace falta EAN-13 o UPC-A: lo lee la caja, y sin un GTIN de GS1 no se acepta. Para seguimiento interno —stock, herramientas, carpetas— basta Code 128 o Code 39.",
          "Si el código vive en una caja de logística, mira ITF-14. El error en este paso es el más caro: las etiquetas se reimprimen, el embalaje impreso con el formato equivocado no.",
        ],
      },
      {
        heading: "Paso 2. Reunir los datos",
        paragraphs: [
          "Para EAN-13 son trece dígitos: prefijo, número de fabricante, número de artículo y dígito de control. Para un código interno sirve cualquier cifra, pero el dígito de control hay que calcularlo o la caja rechazará el código.",
          "Code 128 acepta casi todo: referencia, número de serie, dirección de estantería. El único límite es la longitud: más caracteres, código más ancho. En una etiqueta pequeña diez caracteres se leen mejor que treinta.",
        ],
      },
      {
        heading: "Paso 3. Generar y guardar",
        paragraphs: [
          "En Qrix elige el formato, escribe el valor y revisa la vista previa: las barras deben llevar los mismos caracteres y el dígito de control debe añadirse solo. Guarda SVG para imprenta o PNG para pantalla.",
          "El SVG es mejor para imprimir: escala sin perder nitidez y la imprenta no pedirá el vector. En PNG toma píxeles de sobra para que el código no se vea borroso dentro de una maqueta.",
        ],
      },
      {
        heading: "Paso 4. Imprimir y probar",
        paragraphs: [
          "Imprime sobre blanco y no deformes: un código de barras no se escala en ancho separado de la altura, a los formatos no les gusta. Deja márgenes: la zona de silencio debe quedar blanca, si no el lector no encuentra el inicio del código.",
          "Prueba con el lector que se va a usar de verdad: móvil, lector de mano, caja. Si no lee a la primera, sube la altura de las barras y el contraste, no la resolución de la impresora.",
          "Y por último, imprime el valor legible bajo el código. Si el lector falla, el número se puede teclear — eso salva un inventario.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué formato para seguimiento interno?",
        a: "Code 128 si necesitas letras y dígitos, Code 39 si importa la tolerancia de impresión. Para un almacén con números largos, Code 128 es más compacto y más fiable.",
      },
      {
        q: "¿Hay que registrar el código de barras?",
        a: "Para vender en tiendas sí: el GTIN se obtiene en GS1. Para uso interno no hace falta registro: basta con que el código sea único dentro de tu sistema.",
      },
      {
        q: "¿Por qué mi móvil no lee el código?",
        a: "Casi siempre por reflejos, tamaño pequeño y falta de márgenes. Prueba a aumentar la altura de las barras, quitar el brillo y dejar un margen blanco de al menos diez veces la barra más fina.",
      },
      {
        q: "¿Se puede imprimir en una impresora normal?",
        a: "Sí, una láser de 300 ppp sirve para Code 128 y Code 39. La de inyección también, si el papel no se corre: las barras finas son lo primero que se pierde cuando la tinta empapa.",
      },
    ],
    cta: "Crear un código de barras",
    ctaHref: "/barcode",
  },
  {
    slug: "qr-kod-vizitka",
    title: "Tarjeta de visita en QR: vCard sin errores",
    description:
      "Cómo meter una tarjeta de visita en un QR: qué campos hacen falta, por qué se rompe el cirílico, vCard 2.1 frente a 3.0 y cómo probar antes de imprimir.",
    h1: "Tarjeta de visita en QR: vCard sin errores",
    lede: "Este código no lleva un enlace sino la tarjeta: nombre, empresa, teléfono. El móvil la lee y ofrece guardar el contacto, sin teclear nada y sin internet.",
    demo: {
      value: "BEGIN:VCARD\nVERSION:3.0\nFN:Alexey Maletskiy\nORG:Qrix\nTEL:+7 999 000-00-00\nEND:VCARD",
      label: "vCard: unas líneas de texto que el móvil convierte en un contacto",
    },
    sections: [
      {
        heading: "Qué es vCard y por qué va dentro del código",
        paragraphs: [
          "vCard es un formato de texto para tarjetas de visita con más de veinte años. Tiene campos para nombre, empresa, puesto, teléfonos, correo, dirección y nota. Los móviles y clientes de correo lo entienden sin instalar nada.",
          "El código guarda esas líneas enteras, así que la tarjeta funciona sin conexión y no depende de ninguna web. La persona apunta con la cámara, ve la ficha del contacto y la guarda con un toque.",
          "La otra cara: hay más datos que en un enlace, así que el código es más denso. En una pegatina pequeña puede no leerse: una vCard conviene imprimirla más grande que un código normal.",
        ],
      },
      {
        heading: "El conjunto mínimo de campos",
        paragraphs: [
          "Mínimo útil: nombre (FN), empresa (ORG) y una vía de contacto: teléfono (TEL) o correo (EMAIL). Con eso el contacto se guarda y se reconoce.",
          "Lo demás es opcional: puesto (TITLE), sitio (URL), dirección (ADR), nota (NOTE). Más campos, código más largo: diez líneas sobre logros están mejor en papel.",
          "El formato exige BEGIN:VCARD en la primera línea y END:VCARD en la última. Sin ellas el móvil no sabe que es una tarjeta y muestra texto plano.",
        ],
      },
      {
        heading: "Por qué se rompe el cirílico",
        paragraphs: [
          "vCard 2.1 no supone UTF-8 por defecto y algunos móviles antiguos leen las letras rusas como basura. vCard 3.0 ya espera UTF-8, así que los dispositivos modernos la leen bien.",
          "Los campos tienen caracteres de servicio: el punto y coma separa partes del nombre, la coma separa elementos de una lista, la barra invertida escapa. Sin escapar, el móvil corta el valor: una empresa «Ivanov; socios» se convierte en dos.",
          "Por eso conviene probar los valores largos en un móvil real: iPhone y Android. Es más rápido que descubrir en la tirada por qué el lector muestra medio nombre.",
        ],
      },
      {
        heading: "Imprimir y comprobar",
        paragraphs: [
          "Tamaño como el de un código con enlace largo: desde tres centímetros, y más si hay muchos campos. Una tarjeta rara vez se lee de lejos: importan más el contraste y la nitidez.",
          "Comprueba en dos móviles de sistemas distintos: uno muestra vista previa del contacto, otro puede abrir texto. Es normal, pero asegúrate de que están todos los campos.",
          "Y deja texto legible en el papel: nombre, teléfono, correo. El código acelera el guardado, pero si la cámara falla hay que saber a quién llamar.",
        ],
      },
    ],
    faq: [
      {
        q: "¿En qué se diferencia una vCard de un enlace a una web?",
        a: "Un enlace abre una página y necesita internet. Una vCard guarda el contacto dentro del código y funciona sin conexión, a cambio de un código más denso.",
      },
      {
        q: "¿Se puede poner una foto en la vCard?",
        a: "Técnicamente sí, pero el código crece mucho y deja de leerse en papel. Para una foto, mejor un enlace al perfil o a una página de contacto.",
      },
      {
        q: "¿Cuántos campos caben?",
        a: "Cuantos más campos, más denso el código y más grande hay que imprimirlo. Límite práctico: nombre, empresa, puesto, dos teléfonos, correo y sitio.",
      },
      {
        q: "¿Por qué mi móvil no ofrece guardar el contacto?",
        a: "Lo más probable es que la estructura esté rota: falta BEGIN:VCARD o END:VCARD, no se escaparon los puntos y comas, o se usó un formato antiguo con codificación que el aparato no entiende.",
      },
    ],
    cta: "Crear una vCard QR",
    ctaHref: "/?type=contact",
  },
  {
    slug: "razmer-i-pechat-qr",
    title: "Tamaño de un QR para imprimir: cuántos centímetros",
    description:
      "Cómo elegir el tamaño de un QR: la regla de distancia, por qué el módulo importa más que los centímetros, qué márgenes hacen falta y por qué un enlace largo se lee peor.",
    h1: "Tamaño de un QR para imprimir: cuántos centímetros",
    lede: "Un código falla cuando sus módulos son demasiado pequeños, y el tamaño en centímetros no dice nada por sí solo. Deciden la densidad, la distancia y los márgenes.",
    demo: {
      value: "https://qr-ix.com/d/print",
      label: "Enlace corto: menos módulos, o sea un punto mayor al mismo tamaño",
    },
    sections: [
      {
        heading: "La regla de la distancia",
        paragraphs: [
          "Regla de trabajo: un centímetro de lado por cada diez centímetros de distancia. Un código de 3 cm se lee a 30 cm, uno de 10 cm a un metro, un cartel de 30 cm a tres metros.",
          "Para una tarjeta o una pegatina, el límite bajo son 2 cm y lo cómodo 3 cm. Por debajo de dos centímetros el móvil aún puede leer, pero solo con buena luz y sin reflejos: en papel mate es una lotería.",
        ],
      },
      {
        heading: "El módulo importa más que los centímetros",
        paragraphs: [
          "Un QR se compone de módulos, los cuadraditos. Un enlace corto tiene menos, uno largo más. Mete una dirección larga en los mismos 2 cm y cada módulo encoge, así que el código deja de leerse aunque el tamaño impreso no cambió.",
          "Referencia práctica: el lado del módulo no debe bajar de 0,3–0,4 mm en impresión. El cálculo es simple: divide el tamaño del código entre el número de módulos por lado — 29 en la versión 3, 57 en la 10.",
          "Conclusión: si quieres un código pequeño, acorta el enlace. Una dirección corta baja la densidad y deja margen para una impresión imprecisa.",
        ],
      },
      {
        heading: "Márgenes, contraste y material",
        paragraphs: [
          "El código necesita una zona clara de al menos cuatro módulos: así el lector encuentra los bordes. Un código pegado a un borde oscuro o recortado al ras se lee peor, aunque todo lo demás sea perfecto.",
          "El contraste debe ser alto: módulos oscuros sobre fondo claro. Un código invertido —claro sobre oscuro— no lo leen todos los lectores, y el laminado brillante produce reflejos que matan la lectura.",
          "En film transparente y metal, imprime el código sobre fondo blanco: el lector necesita un fondo, si no ve el contraste de lo que hay detrás.",
        ],
      },
      {
        heading: "Comprobar antes de la tirada",
        paragraphs: [
          "No lo pruebes en pantalla: imprime una prueba en el mismo papel y con el mismo método. La pantalla es más brillante y nítida que cualquier impresión, así que lo que allí se lee puede fallar en papel.",
          "Prueba desde la distancia real y en varios móviles: un lector se apaña mejor y otro peor. Si no se lee a la primera, aumenta el tamaño, no la resolución del archivo.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuál es el tamaño mínimo de un QR?",
        a: "Unos 2 cm de lado para un enlace corto leído a 20–30 cm. Con una dirección larga el mínimo sube: los módulos no deben bajar de 0,3 mm.",
      },
      {
        q: "¿Por qué se lee peor un código con enlace largo?",
        a: "Un enlace largo necesita más módulos. A igual tamaño físico cada módulo es menor y a la cámara le cuesta distinguir cuadrados vecinos.",
      },
      {
        q: "¿Se puede imprimir un QR sobre fondo de color?",
        a: "Sí, si el contraste con los módulos es alto: código oscuro sobre fondo claro. Muchos lectores rechazan la inversión y el contraste bajo.",
      },
      {
        q: "¿Hacen falta márgenes?",
        a: "Sí, al menos cuatro módulos de margen claro. Sin ellos el lector no encuentra el borde del código, sobre todo junto a texto o al borde de la pegatina.",
      },
    ],
    cta: "Crear un código del tamaño justo",
    ctaHref: "/",
  },
  {
    slug: "ean-13-iznutri",
    group: "barcode",
    title: "EAN-13 por dentro: qué significan los dígitos y el control",
    description:
      "Desmontamos un código de barras de comercio: prefijo de país, número de fabricante, número de artículo y dígito de control, con un cálculo paso a paso.",
    h1: "EAN-13 por dentro: qué significan los dígitos y el control",
    lede: "Los trece dígitos bajo las barras no son casualidad. Llevan el país de registro, el fabricante, el artículo y un control que detecta erratas.",
    demo: {
      value: "4601234567893",
      kind: "barcode",
      format: "EAN13",
      label: "Trece dígitos: el último es de control y se calcula con los doce primeros",
    },
    sections: [
      {
        heading: "De qué se compone el número",
        paragraphs: [
          "EAN-13 es un GTIN de trece dígitos. Los dos o tres primeros indican el país o región de registro, luego va el número de empresa que emite GS1, después el número de artículo dentro de la empresa y el último dígito es el de control.",
          "El prefijo no dice dónde se fabricó el producto: muestra dónde se registró el número. Un chocolate hecho en un país puede llevar el prefijo de otro si la marca registró allí el código.",
          "El número de artículo es único dentro de la empresa. Un GTIN es un producto con un peso y un envase: si cambia el volumen o el sabor, hace falta un código nuevo.",
        ],
      },
      {
        heading: "Cómo se calcula el dígito de control",
        paragraphs: [
          "Se toman los doce primeros dígitos y se numeran de izquierda a derecha. Los de posición impar se multiplican por 1 y los de posición par por 3. Se suma todo, se descartan las decenas y se completa el resto hasta diez.",
          "Ejemplo: 4 6 0 1 2 3 4 5 6 7 8 9. Suma ponderada: 4 + 18 + 0 + 3 + 2 + 9 + 4 + 15 + 6 + 21 + 8 + 27 = 117. La última cifra es 7, así que el control es 3: 4601234567893.",
          "El control detecta justo las erratas: si se cambia un dígito, la suma cambia y el código no cuadra. La caja o el lector rechazará ese código de barras.",
        ],
      },
      {
        heading: "Por qué protesta la caja",
        paragraphs: [
          "Tres causas frecuentes: dígito de control erróneo, número que no está en la base de la tienda, código ya usado por otro producto. La primera se ve al instante: el lector informa de un error de formato.",
          "La segunda es organizativa: el código es correcto, pero el producto falta en el catálogo. La tercera pasa con generación manual, cuando un fabricante inventa números y acaba con duplicados.",
          "Por eso el comercio toma un GTIN de GS1: así el número es único en el mundo y no hay que acordarlo con cada tienda.",
        ],
      },
      {
        heading: "Código propio sin GS1",
        paragraphs: [
          "El seguimiento interno no exige registro. Los prefijos 02 y 20–29 están reservados para uso interno: esos códigos no llegan al comercio, pero funcionan perfectamente en almacén e inventario.",
          "Si el producto se queda en la empresa, sirve cualquier número: solo hay que calcular el control y evitar repeticiones. Qrix calcula el dígito de control por ti.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Dónde consigo un GTIN para un producto?",
        a: "En GS1: la organización emite el prefijo y lleva el registro. En Rusia es GS1 Russia; en otros países, la delegación local de GS1.",
      },
      {
        q: "¿Se puede calcular el control a mano?",
        a: "Sí, con pesos 1 y 3: la suma de los dígitos en posición impar más tres veces la de posición par, y luego completar hasta diez. Qrix lo hace automáticamente.",
      },
      {
        q: "¿Qué pasa si el control no cuadra?",
        a: "El lector informa de un error de formato y la caja no acepta el producto. Hay que reimprimir el código: la comprobación va dentro del formato.",
      },
      {
        q: "¿Es obligatorio EAN-13 en comercio?",
        a: "Para vender en tiendas y para el marcado, sí: se usa un GTIN. Para necesidades internas puedes imprimir tus códigos en los rangos reservados.",
      },
    ],
    cta: "Crear un código de barras",
    ctaHref: "/barcode",
  },
  {
    slug: "datamatrix-i-markirovka",
    group: "barcode",
    title: "DataMatrix y marcado: en qué se diferencia del QR",
    description:
      "Qué es DataMatrix, por qué lo usa la trazabilidad, en qué se diferencia de un código QR y por qué a veces hay dos códigos en un mismo envase.",
    h1: "DataMatrix y marcado: en qué se diferencia del QR",
    lede: "En una caja de medicamento o un paquete de tabaco suele haber no un QR sino un pequeño cuadrado de puntos. Es DataMatrix, el formato elegido para el marcado.",
    demo: {
      value: "0104601234567893215QRIX",
      kind: "qr",
      label: "La misma cadena de marcado, pero en QR para que la lea un móvil normal",
    },
    sections: [
      {
        heading: "Qué es DataMatrix",
        paragraphs: [
          "DataMatrix es un código bidimensional como el QR, pero con otra geometría: tiene lados sólidos en escuadra que el lector usa para orientarse, y los datos van en una rejilla densa de puntos.",
          "Con los mismos datos, DataMatrix es más compacto que el QR, por eso se elige para envases pequeños: ampollas, paquetes de tabaco, etiquetas de joyería. En un cuadrado de un centímetro cabe un número de serie.",
        ],
      },
      {
        heading: "Por qué lo usa el marcado",
        paragraphs: [
          "El marcado traza el producto de la fábrica a la caja. El código lleva no solo el número de artículo sino el número de serie de ese envase concreto, así que dos envases iguales se diferencian.",
          "Eso sirve contra las falsificaciones y para la contabilidad: al vender, el código se anula y el mismo envase no se puede vender dos veces. De ahí DataMatrix con número de serie único.",
        ],
      },
      {
        heading: "En qué se diferencia del QR",
        paragraphs: [
          "Cualquier móvil lee QR; no todos leen DataMatrix. La cámara del iPhone no siempre lo reconoce, mientras que los lectores de marcado leen ambos formatos.",
          "El QR suele codificar un enlace o texto; el DataMatrix del marcado lleva una estructura estricta: identificador de artículo, número de serie y código de verificación. No es texto libre sino campos con longitudes fijas.",
          "Otra diferencia es el tamaño y la densidad: DataMatrix se imprime muy pequeño, mientras que un QR con los mismos datos necesitaría más espacio.",
        ],
      },
      {
        heading: "Por qué dos códigos en un envase",
        paragraphs: [
          "A menudo conviven un DataMatrix de marcado y un QR al sitio de la marca. El primero es para el Estado y la caja; el segundo, para el cliente que quiere saber más.",
          "Son trabajos distintos y no se pueden fusionar: el marcado exige un número de serie inmutable, y un enlace puede cambiar. Por eso los fabricantes imprimen los dos.",
        ],
      },
    ],
    faq: [
      {
        q: "¿DataMatrix es lo mismo que QR?",
        a: "No. Es otro formato bidimensional, con otra geometría y otra estructura de datos. Los lectores suelen leer ambos; los móviles, solo QR.",
      },
      {
        q: "¿Puedo usar DataMatrix para mi propio seguimiento?",
        a: "Sí, pero necesitas un lector que lo lea: la cámara de un móvil no siempre puede. Para tareas internas es más simple QR o Code 128.",
      },
      {
        q: "¿Qué es un código de marcado?",
        a: "Una cadena con identificador de artículo, número de serie y código de verificación. Se pone en el envase y se anula al vender, así no se vende dos veces.",
      },
      {
        q: "¿Por qué QR y DataMatrix en el mismo envase?",
        a: "Son tareas distintas: DataMatrix sirve a la trazabilidad y a la caja; el QR, al cliente que quiere la página de la marca o el prospecto.",
      },
    ],
    cta: "Crear un código QR",
    ctaHref: "/",
  },
  {
    slug: "chto-skaner-uznaet",
    title: "Qué revela un escaneo sobre la persona tras el QR",
    description:
      "Qué se ve al escanear un código estático o dinámico: qué datos se recogen, para qué sirve un hash de IP, si se ponen cookies y si se puede identificar a alguien.",
    h1: "Qué revela un escaneo sobre la persona tras el QR",
    lede: "Un escaneo es una petición, no una vigilancia. Pero un código dinámico sabe más que uno estático, y conviene saber qué acaba en las estadísticas.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "Un código dinámico: el servidor ve una visita, no una persona",
    },
    sections: [
      {
        heading: "Un código estático no transmite nada",
        paragraphs: [
          "Hasta que la persona abre el enlace no pasa nada: un QR es una imagen, no una baliza. El móvil lo analiza en local y, antes de abrir la dirección, nadie sabe nada.",
          "Incluso tras la visita el servidor ve una petición normal: la dirección de la página, el tipo de navegador, una región aproximada por IP. Es igual que escribir la dirección a mano: el QR no añade nada.",
        ],
      },
      {
        heading: "Un código dinámico sabe que hubo visita",
        paragraphs: [
          "Un código dinámico apunta al dominio del servicio y la redirección pasa por un servidor. Así el servicio conoce la hora, el país por una cabecera y el tipo de dispositivo. Todo se agrega en estadísticas: cuántos escaneos, desde dónde, en móvil u ordenador.",
          "Contar escaneos únicos requiere un identificador. Hay dos vías: poner una cookie o aplicar un hash a la IP con el día. Qrix elige la segunda: sin cookies y con el hash cambiando a diario, así la visita de ayer no se une a la de hoy.",
        ],
      },
      {
        heading: "Qué no se puede saber",
        paragraphs: [
          "El código no conoce nombre, teléfono ni ubicación exacta. No accede a los contactos ni lee el móvil: eso exige permisos que nadie concede al escanear.",
          "El país sale de la IP y puede fallar: una VPN muestra otro país y un operador móvil la ciudad de su nodo. «Desde dónde se escaneó» es una pista, no un hecho.",
          "Y lo principal: el código no es un rastreador por sí mismo. El seguimiento aparece solo si un servicio recoge a propósito más de lo necesario.",
        ],
      },
      {
        heading: "Cómo elegir un servicio",
        paragraphs: [
          "Pregunta qué se guarda: IPs crudas o un hash, si se ponen cookies, si hay cesión a terceros y cuánto viven los registros. Un buen servicio lo responde en su documentación, no tras escribir a soporte.",
          "Si no necesitas estadísticas, un código estático siempre es más privado: no sale de la imagen. Si las necesitas, quédate con lo mínimo: día, país, dispositivo.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puede un QR rastrear a una persona?",
        a: "El código no contiene nada sobre la persona. Un código dinámico revela una visita anónima, pero no identidad, teléfono ni lugar exacto.",
      },
      {
        q: "¿Qrix guarda direcciones IP?",
        a: "No. Los escaneos únicos se cuentan con un hash de dirección, sal y día: la IP no se almacena ni se puede reconstruir.",
      },
      {
        q: "¿Para qué se usan cookies al escanear?",
        a: "Normalmente para unir varias visitas de una misma persona. Qrix no pone ninguna: un hash diario basta para un contador.",
      },
      {
        q: "¿Qué ve el dueño del código?",
        a: "Escaneos por día, países y tipos de dispositivo. Sin datos personales: no se puede aislar a una persona concreta.",
      },
    ],
    cta: "Crear un código",
    ctaHref: "/",
  },
];

export const es: LandingBundle = { chrome, pages };
