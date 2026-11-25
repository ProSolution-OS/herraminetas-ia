// Guías evergreen sobre uso de modelos de lenguaje. No citan precios ni nombres de modelos concretos
// porque cambian con frecuencia: enseñan el método para calcularlos con datos actuales del proveedor.

export const guiasA = [
  {
    slug: 'que-es-un-token',
    title: 'Qué es un token y cómo se cuenta en un modelo de lenguaje',
    description: 'Qué son los tokens, por qué los modelos de IA cobran por ellos, cuántos tiene un texto en español y cómo estimarlos antes de enviar una petición.',
    published: '2026-11-25',
    tools: ['token-counter', 'llm-cost'],
    intro: [
      'Cuando usas un asistente de inteligencia artificial, lo que escribes y lo que responde se mide en tokens, no en palabras. Es la unidad con la que el modelo lee, con la que se limita cuánto cabe en una conversación y con la que casi todos los proveedores calculan la factura. Entender qué es un token es el primer paso para no llevarte sorpresas con el costo.',
      'Esta guía explica qué es un token con ejemplos, por qué el español gasta más que el inglés, cómo estimar los tokens de un texto sin herramientas especiales y qué errores de cálculo se repiten con más frecuencia.',
    ],
    sections: [
      {
        h: 'Un token es un trozo de texto',
        p: [
          'Un modelo de lenguaje no procesa letras ni palabras completas. Antes de leer tu mensaje lo divide en fragmentos llamados tokens. Un token puede ser una palabra corta entera, como «casa», una parte de una palabra larga, como «electro» y «domést» y «ico», un signo de puntuación o incluso un espacio unido a la palabra siguiente.',
          'Esa división la hace un programa llamado tokenizador, y cada familia de modelos tiene el suyo. Por eso el mismo texto puede dar un número de tokens distinto según el modelo que uses. Las diferencias suelen ser pequeñas, pero existen, y conviene recordarlas cuando hagas cálculos precisos.',
        ],
      },
      {
        h: 'Cuántos tokens tiene un texto',
        p: [
          'Como regla práctica para el inglés, un token equivale a unos cuatro caracteres y cien tokens son aproximadamente setenta y cinco palabras. Para el español, el número suele ser algo mayor, porque las palabras son más largas, hay tildes y conjugaciones, y los tokenizadores se entrenan sobre todo con texto en inglés.',
          'Un cálculo rápido que funciona bien para presupuestar es dividir el número de caracteres entre cuatro. Una página de texto con unas 500 palabras y unos 3.000 caracteres ronda los 750 tokens con esta regla. Es una estimación para planificar, no una medida exacta.',
        ],
        ul: [
          'Una frase corta de 60 caracteres: unos 15 tokens.',
          'Un párrafo de 600 caracteres: unos 150 tokens.',
          'Un artículo de 1.200 palabras en español: entre 2.000 y 2.500 tokens, según el modelo.',
          'Un código fuente de 100 líneas: entre 800 y 1.500 tokens, porque los símbolos se dividen mucho.',
        ],
      },
      {
        h: 'Por qué los proveedores cobran por tokens',
        p: [
          'El trabajo del modelo es proporcional a la cantidad de texto que procesa y que genera. Cobrar por tokens refleja ese trabajo de forma justa: una pregunta de una línea cuesta muy poco y un documento de veinte páginas cuesta más. Casi todos los proveedores separan dos precios, el de los tokens de entrada, que es lo que tú envías, y el de salida, que es lo que el modelo escribe.',
          'La salida suele costar varias veces más que la entrada, porque generar texto exige más cálculo que leerlo. Por eso una aplicación que pide respuestas largas puede gastar mucho más de lo que parece al mirar solo el tamaño de las preguntas.',
        ],
      },
      {
        h: 'Cómo estimar los tokens paso a paso',
        p: ['Si necesitas una cifra antes de hacer la petición, el método más sencillo es este.'],
        ol: [
          'Pega el texto en un contador y apunta el número de caracteres, con espacios.',
          'Divide ese número entre cuatro y redondea hacia arriba. Esa es tu estimación de tokens de entrada.',
          'Calcula cuánto esperas que responda el modelo y repite la cuenta para obtener los tokens de salida.',
          'Suma ambos y compara con el límite de la conversación del modelo que vayas a usar.',
          'Si el resultado está cerca del límite, recorta el texto o divídelo en partes.',
        ],
      },
      {
        h: 'Un ejemplo resuelto',
        p: [
          'Imagina que quieres resumir un informe de 24.000 caracteres. Con la regla de cuatro caracteres por token, el informe ocupa unos 6.000 tokens de entrada. Si pides un resumen de unas 300 palabras, que son aproximadamente 1.800 caracteres, la salida será de unos 450 tokens.',
          'En total la petición mueve unos 6.450 tokens. Si el precio fuera de 3 por cada millón de tokens de entrada y de 15 por cada millón de salida, el costo sería 0,018 por la entrada y 0,00675 por la salida, algo menos de 0,025 en total. Resumir mil informes iguales costaría unos 25. Con las cifras reales de tu proveedor puedes repetir este cálculo en la calculadora de costo de esta web.',
        ],
      },
      {
        h: 'Errores frecuentes al contar tokens',
        ul: [
          'Contar palabras en lugar de tokens: el número de palabras subestima el consumo, sobre todo en español y en código.',
          'Olvidar el texto oculto: las instrucciones del sistema, el historial de la conversación y los documentos adjuntos también cuentan como entrada.',
          'Ignorar la salida: pedir «explícalo con detalle» puede multiplicar por cinco los tokens generados.',
          'Dar por buena una estimación para decisiones críticas: si el presupuesto es ajustado, mide con el contador oficial del proveedor.',
        ],
      },
    ],
  },
  {
    slug: 'calcular-costo-app-ia',
    title: 'Cómo calcular el costo mensual de una aplicación con IA antes de construirla',
    description: 'Método paso a paso para estimar el gasto mensual de una app que usa un modelo de lenguaje por API, con un ejemplo resuelto y los márgenes de seguridad que conviene añadir.',
    published: '2026-11-25',
    tools: ['llm-cost', 'token-counter'],
    intro: [
      'Una de las preguntas más habituales al diseñar un producto con inteligencia artificial es cuánto va a costar mantenerlo cuando lo usen personas reales. Un prototipo que cuesta unos céntimos al día puede convertirse en una factura importante cuando se multiplica por miles de usuarios. Estimar el costo antes de programar evita descubrirlo por sorpresa.',
      'La buena noticia es que el cálculo es sencillo y se puede hacer con una hoja de papel. Solo hace falta conocer cuatro datos: cuántas peticiones habrá, cuántos tokens tiene cada una, cuánto genera el modelo y qué precio fija el proveedor.',
    ],
    sections: [
      {
        h: 'Los cuatro datos que necesitas',
        ul: [
          'Número de peticiones al mes: usuarios activos por las veces que cada uno usa la función.',
          'Tokens de entrada por petición: instrucciones fijas, historial y la pregunta del usuario.',
          'Tokens de salida por petición: la longitud media de la respuesta del modelo.',
          'Precios del proveedor: por cada millón de tokens de entrada y de salida, que debes copiar de su página oficial el día que hagas el cálculo.',
        ],
      },
      {
        h: 'La fórmula',
        p: [
          'El costo de una petición es el resultado de multiplicar los tokens de entrada por su precio y sumar los tokens de salida por el suyo, dividiendo ambos productos entre un millón. El costo mensual es el de una petición por el número de peticiones al mes.',
          'Con esta fórmula puedes comparar proveedores, ver qué parte del gasto viene de la entrada y cuál de la salida, y decidir dónde conviene optimizar primero.',
        ],
      },
      {
        h: 'Un ejemplo completo',
        p: [
          'Supón un asistente de atención al cliente que atiende 2.000 consultas al día, es decir, 60.000 al mes. Cada consulta envía unos 800 tokens de entrada, entre las instrucciones fijas y el mensaje del cliente, y recibe una respuesta de unos 300 tokens. Para el ejemplo usaremos un precio ficticio de 3 por millón de tokens de entrada y 15 por millón de salida.',
          'Los tokens de entrada al mes son 60.000 por 800, es decir, 48 millones, que cuestan 144. Los de salida son 60.000 por 300, es decir, 18 millones, que cuestan 270. El total es de 414 al mes, lo que da unos 0,0069 por consulta.',
          'Fíjate en que la salida, aunque tiene menos tokens, pesa casi el doble que la entrada en la factura. Eso indica dónde está el mayor margen de ahorro: acortar las respuestas.',
        ],
      },
      {
        h: 'Márgenes de seguridad',
        p: ['Las estimaciones iniciales casi siempre se quedan cortas. Estos márgenes ayudan a no infravalorar el gasto.'],
        ul: [
          'Añade un 20 o 30 % por picos de uso y por conversaciones más largas que la media.',
          'Reserva un margen para reintentos: si una petición falla y se repite, se cobra dos veces.',
          'Considera el historial: en un chat, cada turno vuelve a enviar los mensajes anteriores y la entrada crece con la conversación.',
          'Revisa el cálculo cada mes con los datos reales de consumo que muestra el panel del proveedor.',
        ],
      },
      {
        h: 'De usuarios a peticiones: cómo estimar el volumen',
        p: [
          'El dato más difícil de acertar suele ser el número de peticiones. Para estimarlo, parte de los usuarios activos al mes y multiplica por la frecuencia con que cada uno usa la función. Si esperas 1.500 usuarios activos y cada uno hace una media de 20 consultas al mes, son 30.000 peticiones.',
          'Piensa en tres escenarios: uno prudente, uno realista y uno optimista. Calcula el costo de cada uno y comprueba que el negocio sigue siendo viable incluso en el escenario de mayor uso. Es mejor descubrir ahora que un producto muy popular sería ruinoso que después de lanzarlo.',
          'Recuerda también que los usuarios de pago y los gratuitos se comportan distinto. Si ofreces una versión gratuita, limita las peticiones por persona, porque un pequeño porcentaje de usuarios suele generar la mayor parte del consumo.',
        ],
      },
      {
        h: 'Cómo medir los tokens reales de tu caso',
        p: [
          'No adivines el tamaño medio de tus peticiones. Reúne entre veinte y cincuenta ejemplos reales o realistas, mide los caracteres de cada uno, divide entre cuatro y calcula la media. Haz lo mismo con las respuestas que quieres obtener. Esa muestra pequeña te dará un número mucho más fiable que cualquier suposición.',
          'Si todavía no tienes ejemplos reales, ejecuta un piloto con diez o veinte personas durante una semana y mira el consumo que registra el proveedor. Con eso corriges la estimación antes de lanzar.',
        ],
      },
      {
        h: 'Qué hacer si el costo sale demasiado alto',
        p: [
          'Si la cifra no encaja con tu modelo de negocio, tienes varias palancas antes de renunciar a la idea. Puedes acortar las instrucciones fijas, limitar la longitud de las respuestas, usar un modelo más pequeño para las tareas sencillas y reservar el grande para las difíciles, o guardar las respuestas repetidas para no pagarlas dos veces.',
          'La guía sobre cómo reducir el costo de la API de IA desarrolla cada una de estas ideas con ejemplos. Aplicarlas suele recortar entre un tercio y la mitad del gasto sin que el usuario note la diferencia.',
        ],
      },
    ],
  },
  {
    slug: 'reducir-costo-api-ia',
    title: 'Diez formas de reducir el costo de la API de un modelo de lenguaje',
    description: 'Técnicas prácticas para gastar menos en tokens sin perder calidad: prompts más cortos, límites de salida, caché, modelos por tarea y control del historial.',
    published: '2026-11-25',
    tools: ['llm-cost', 'token-counter', 'prompt-generator'],
    intro: [
      'El gasto en una API de inteligencia artificial rara vez se debe a una sola causa. Suele ser la suma de instrucciones demasiado largas, respuestas más extensas de lo necesario, historiales que crecen sin control y un modelo potente usado para tareas que no lo requieren. La buena noticia es que cada una tiene arreglo.',
      'Estas diez técnicas están ordenadas aproximadamente de mayor a menor impacto en la mayoría de proyectos. Puedes aplicarlas una a una y medir el efecto con la calculadora de costo antes y después.',
    ],
    sections: [
      {
        h: 'Reduce lo que envías',
        ol: [
          'Acorta las instrucciones fijas. Muchos prompts arrastran frases redundantes que nadie ha revisado. Léelo línea por línea y quita todo lo que no cambie la respuesta.',
          'Envía solo el contexto necesario. En lugar de pegar un documento entero, extrae los párrafos relevantes para la pregunta antes de enviarlos.',
          'Resume el historial. En un chat largo, sustituye los mensajes antiguos por un resumen breve y conserva solo los últimos turnos completos.',
        ],
      },
      {
        h: 'Controla lo que genera el modelo',
        p: ['Como la salida cuesta más por token que la entrada, cada palabra que ahorres aquí vale más.'],
        ol: [
          'Fija un límite máximo de tokens de salida en cada petición, para evitar respuestas descontroladas.',
          'Pide el formato justo. Una instrucción como «responde en un máximo de tres frases» o «devuelve solo un JSON con estos campos» elimina introducciones y despedidas innecesarias.',
          'Evita pedir razonamientos extensos cuando solo necesitas el resultado final, salvo que la calidad lo requiera.',
        ],
      },
      {
        h: 'Elige el modelo adecuado para cada tarea',
        ol: [
          'Usa un modelo pequeño para tareas sencillas como clasificar, extraer datos o reformular. Suelen costar una fracción de los grandes y rinden igual en esos casos.',
          'Reserva el modelo grande para las peticiones difíciles. Un sistema que decide primero si la consulta es fácil o compleja puede ahorrar mucho.',
        ],
      },
      {
        h: 'Evita pagar dos veces lo mismo',
        ol: [
          'Guarda las respuestas a preguntas que se repiten. Si cien usuarios preguntan lo mismo, no hace falta llamar al modelo cien veces.',
          'Usa el almacenamiento en caché de instrucciones si tu proveedor lo ofrece: la parte fija del prompt, que se repite en cada petición, se cobra a un precio reducido a partir de la segunda vez.',
          'Agrupa peticiones cuando no sean urgentes. Algunos proveedores ofrecen procesamiento por lotes con descuento a cambio de esperar la respuesta.',
        ],
      },
      {
        h: 'Un ejemplo con números',
        p: [
          'Retomemos el asistente de 60.000 consultas al mes con 800 tokens de entrada y 300 de salida, que a un precio de 3 y 15 por millón costaba 414 al mes. Revisamos las instrucciones y las dejamos en 500 tokens de entrada, y limitamos las respuestas a unos 200 tokens.',
          'La entrada pasa a 30 millones de tokens, que cuestan 90, y la salida a 12 millones, que cuestan 180. El total baja a 270 al mes, un ahorro de 144, aproximadamente un 35 %. Y todavía no hemos usado caché ni un modelo más pequeño para las consultas fáciles, que podrían recortar otro tanto.',
        ],
      },
      {
        h: 'Errores que encarecen la factura sin que lo notes',
        ul: [
          'Bucles y reintentos sin límite: si una petición falla y el programa la repite sin tope, cada intento se cobra. Limita los reintentos a dos o tres y añade una espera entre ellos.',
          'Peticiones duplicadas: un botón que se pulsa dos veces o una pantalla que recarga y vuelve a llamar al modelo multiplica el gasto. Desactiva el botón mientras se espera la respuesta.',
          'Registros y pruebas en producción: los desarrolladores que prueban con el mismo servicio que usan los clientes consumen tokens reales. Usa una clave y un límite distintos para pruebas.',
          'Claves expuestas: una clave de API publicada por error puede ser usada por terceros y generar una factura enorme. Guárdala siempre en variables de entorno y nunca en el código visible.',
          'Respuestas que nadie lee: si generas un resumen que luego no se muestra, o una traducción que no se usa, estás pagando por nada.',
        ],
      },
      {
        h: 'Lista de comprobación mensual',
        ol: [
          'Abre el panel de consumo del proveedor y anota los tokens de entrada y de salida del mes.',
          'Divide el gasto entre el número de peticiones para obtener el costo medio y compáralo con el mes anterior.',
          'Busca picos: un día con un consumo muy superior al resto suele indicar un fallo o un uso anómalo.',
          'Revisa las diez peticiones más largas y pregúntate si necesitaban tanto texto.',
          'Establece un límite de gasto mensual en la cuenta, para que un descuido no se convierta en un problema serio.',
        ],
      },
      {
        h: 'Mide antes de optimizar',
        p: [
          'No recortes a ciegas. Una instrucción más corta puede empeorar la calidad si eliminas un matiz importante. Antes de cada cambio, guarda un conjunto de veinte o treinta ejemplos representativos y compara las respuestas de la versión antigua y la nueva. Si la calidad se mantiene, adopta el cambio; si baja, descártalo o ajústalo.',
          'Revisa también el consumo real cada semana en el panel del proveedor. Un solo caso mal diseñado, como un bucle que repite una petición, puede dispararse sin que lo notes hasta que llegue la factura.',
        ],
      },
    ],
  },
  {
    slug: 'guia-de-prompts',
    title: 'Guía de prompts: cómo pedirle a una IA lo que realmente necesitas',
    description: 'Estructura de un buen prompt con rol, tarea, contexto, formato y tono, ejemplos de antes y después y los errores más comunes al escribir instrucciones para una IA.',
    published: '2026-11-25',
    tools: ['prompt-generator', 'token-counter'],
    intro: [
      'La calidad de la respuesta de un asistente de inteligencia artificial depende en gran parte de la calidad de la pregunta. Dos personas con el mismo modelo pueden obtener resultados muy distintos solo por cómo formulan lo que piden. Un buen prompt no necesita trucos: necesita claridad.',
      'Esta guía propone una estructura sencilla de cinco elementos, la ilustra con ejemplos de antes y después y recoge los errores que más se repiten. Al final puedes practicar con el generador de prompts de esta web.',
    ],
    sections: [
      {
        h: 'Los cinco elementos de un buen prompt',
        ul: [
          'Rol: quién quieres que sea el modelo. «Actúa como editor de textos» orienta el vocabulario y el nivel de detalle.',
          'Tarea: qué debe hacer, con un verbo claro. Resumir, traducir, comparar, corregir o proponer.',
          'Contexto: lo que necesita saber para hacerlo bien. A quién va dirigido, qué sabes ya, qué has probado.',
          'Formato: cómo quieres la respuesta. Lista, tabla, tres párrafos, un JSON o un correo corto.',
          'Tono: formal, cercano, técnico o neutro, según quién lo vaya a leer.',
        ],
      },
      {
        h: 'Un ejemplo de antes y después',
        p: [
          'Prompt flojo: «Escribe sobre ahorrar dinero». El modelo no sabe para quién, con qué extensión ni con qué enfoque, así que devolverá un texto genérico que sirve para todo y para nada.',
          'Prompt mejorado: «Actúa como asesor de economía doméstica. Escribe una guía de 300 palabras para personas de 25 a 35 años que quieren empezar a ahorrar con un sueldo de 1.500 al mes. Dame cinco consejos concretos en una lista numerada, con un ejemplo con cifras en cada uno. Usa un tono cercano y sin tecnicismos».',
          'La segunda versión es más larga, pero el modelo ya sabe quién es el lector, cuánto escribir, en qué formato y con qué tono. La respuesta será mucho más útil y necesitarás menos intentos.',
        ],
      },
      {
        h: 'Da ejemplos de lo que quieres',
        p: [
          'Cuando la tarea tiene un formato muy concreto, el mejor atajo es incluir uno o dos ejemplos de la respuesta deseada. Si quieres que el modelo clasifique reseñas, muéstrale dos reseñas con su clasificación y pídele que haga lo mismo con las siguientes.',
          'Esta técnica se llama aprendizaje con ejemplos y suele mejorar mucho la consistencia, a cambio de gastar algunos tokens más en la entrada. Para tareas repetitivas compensa de sobra.',
        ],
      },
      {
        h: 'Itera en vez de buscar el prompt perfecto',
        p: [
          'Casi nunca el primer prompt es el definitivo. Trátalo como un borrador: léelo, comprueba qué falta o qué sobra en la respuesta y ajusta una sola cosa cada vez. Si la respuesta es demasiado larga, añade un límite. Si es demasiado técnica, indica el nivel del lector.',
          'Guarda las versiones que funcionan. Un buen prompt es un activo reutilizable, y con el tiempo acabarás con una pequeña biblioteca para las tareas que repites.',
        ],
      },
      {
        h: 'Errores comunes al escribir prompts',
        ul: [
          'Ser vago: «mejora este texto» no dice qué significa mejorar. Indica si quieres más corto, más formal o con menos errores.',
          'Mezclar varias tareas en una sola petición. Pide una cosa cada vez y encadena los pasos.',
          'No decir qué no quieres. Si no deseas tecnicismos, introducciones o listas, dilo expresamente.',
          'Dar por hechas las respuestas. Los modelos pueden equivocarse y presentar datos inventados con seguridad. Verifica cifras, citas y nombres.',
          'No pedir que pregunte. Añadir «si falta información, pregúntame antes de responder» evita muchas suposiciones.',
        ],
      },
      {
        h: 'Tres plantillas listas para adaptar',
        p: [
          'Resumir: «Actúa como editor. Resume el texto que te paso en cinco puntos, cada uno de máximo veinte palabras, para una persona que no conoce el tema. Si hay cifras importantes, inclúyelas. Texto: [pega aquí el texto]».',
          'Redactar un correo: «Actúa como asistente de comunicación. Redacta un correo de máximo ciento cincuenta palabras para [destinatario] sobre [asunto]. Tono profesional y amable. Termina con una petición clara: [qué quieres que haga]. Si falta algún dato, pregúntamelo antes».',
          'Extraer datos: «Lee la factura que te paso y devuelve solo un JSON con los campos fecha, proveedor, importe total e impuestos. Si un dato no aparece, escribe null. No añadas explicaciones. Factura: [pega aquí el texto]».',
          'En las tres, los corchetes marcan lo que debes sustituir. Guárdalas, adáptalas a tus tareas habituales y ajusta las instrucciones según los resultados que obtengas.',
        ],
      },
      {
        h: 'Prompts largos y costo',
        p: [
          'Un prompt más detallado gasta más tokens de entrada, pero casi siempre compensa porque reduce los reintentos y las respuestas fuera de tema. El equilibrio ideal es incluir todo lo necesario y nada más. Mide la longitud con el contador de tokens y revisa si alguna frase se puede quitar sin perder información.',
          'Si usas el mismo prompt miles de veces desde una aplicación, cada token ahorrado en la parte fija se multiplica por el número de peticiones. En ese caso, optimizar el texto tiene un efecto directo en la factura.',
        ],
      },
    ],
  },
];
