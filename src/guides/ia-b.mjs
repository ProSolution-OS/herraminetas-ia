export const guiasB = [
  {
    slug: 'ventana-de-contexto',
    title: 'La ventana de contexto explicada: qué pasa cuando una conversación con IA se queda sin espacio',
    description: 'Qué es la ventana de contexto de un modelo de lenguaje, por qué el historial encarece cada turno, qué ocurre al superarla y cómo gestionarla con ejemplos numéricos.',
    published: '2026-11-25',
    tools: ['token-counter', 'llm-cost'],
    intro: [
      'Todo modelo de lenguaje tiene un límite de cuánto texto puede tener presente a la vez. Ese límite se llama ventana de contexto y se mide en tokens. Dentro de ella caben las instrucciones, los documentos que adjuntas, toda la conversación anterior y la respuesta que está generando el modelo.',
      'Entender cómo funciona la ventana explica por qué un chat largo empieza a olvidar cosas, por qué cada turno cuesta más que el anterior y qué estrategias existen para trabajar con documentos más grandes de lo que cabe.',
    ],
    sections: [
      {
        h: 'Qué es y qué incluye la ventana',
        p: [
          'La ventana de contexto es la memoria de trabajo del modelo. No guarda nada entre conversaciones: lo único que sabe es lo que está dentro de la ventana en ese momento. Si algo no está ahí, para el modelo no existe.',
          'Dentro de la ventana comparten espacio cuatro cosas: las instrucciones del sistema que define el desarrollador, los documentos o datos que envías, el historial de mensajes anteriores y la respuesta que va a generar. Si el total supera el límite, la petición falla o el sistema recorta contenido.',
        ],
      },
      {
        h: 'Por qué cada turno cuesta más que el anterior',
        p: [
          'Un error muy extendido es pensar que el modelo recuerda la conversación. En realidad, en cada turno la aplicación vuelve a enviar todo el historial junto con el mensaje nuevo. Eso significa que los tokens de entrada crecen con cada intercambio y que el costo total de una conversación aumenta más rápido que su longitud.',
          'Un ejemplo con cifras lo deja claro. Una conversación tiene instrucciones fijas de 500 tokens. Cada turno añade un mensaje de usuario de 300 tokens y una respuesta de 400. En el turno uno se envían 800 tokens de entrada. En el turno dos, 800 más los 700 del turno anterior, es decir, 1.500. En el turno veinte se envían unos 14.100.',
          'Sumando los veinte turnos, el consumo de entrada es de unos 149.000 tokens, frente a 16.000 si el modelo recordara por sí mismo y no hiciera falta reenviar nada. La salida, en cambio, suma solo 8.000 tokens. El historial es, con diferencia, lo que más pesa.',
        ],
      },
      {
        h: 'Qué ocurre cuando se supera el límite',
        ul: [
          'Algunas aplicaciones devuelven un error y piden empezar una conversación nueva.',
          'Otras recortan silenciosamente los mensajes más antiguos, y el modelo olvida el principio de la conversación.',
          'Otras resumen automáticamente lo anterior para liberar espacio, a costa de perder detalles.',
        ],
        p: ['Si trabajas con una aplicación que recorta sin avisar, notarás que el modelo contradice lo que dijo al principio o pide de nuevo datos que ya le diste. Es la señal de que la ventana se ha llenado.'],
      },
      {
        h: 'Una ventana grande no siempre es mejor',
        p: [
          'Es tentador usar siempre toda la ventana disponible, pero tiene inconvenientes. Cuanto más texto envías, más pagas y más tarda la respuesta. Además, en contextos muy largos los modelos pueden prestar menos atención a la información que queda en el medio, de modo que meter todo no garantiza que lo use bien.',
          'Una regla práctica es enviar solo lo que la tarea necesita. Una pregunta sobre un párrafo no requiere enviar el libro entero.',
        ],
      },
      {
        h: 'Estrategias para gestionar el contexto',
        ol: [
          'Resume el historial cada cierto número de turnos y conserva el resumen en lugar de los mensajes originales.',
          'Divide los documentos largos en fragmentos y envía solo los que sean relevantes para la pregunta. Esta técnica se llama recuperación de información.',
          'Empieza una conversación nueva cuando cambies de tema, y copia en ella solo lo imprescindible del contexto anterior.',
          'Guarda los datos importantes, como preferencias o definiciones, en las instrucciones fijas y no dependas de que el modelo los recuerde.',
          'Mide con un contador cuántos tokens ocupa cada parte para saber dónde se va el espacio.',
        ],
      },
      {
        h: 'Un caso práctico: analizar un contrato largo',
        p: [
          'Supón un contrato de 60 páginas con unas 30.000 palabras. En español, eso puede rondar los 45.000 tokens. Si la ventana del modelo es menor, el documento no cabe entero. Si cabe, enviarlo completo en cada pregunta cuesta lo mismo cada vez, aunque solo te interese una cláusula.',
          'Una alternativa mejor es dividir el contrato en secciones, localizar las que contienen la respuesta y enviar solo esas. Con fragmentos de unos 1.500 tokens y tres secciones relevantes por pregunta, cada consulta mueve unos 4.500 tokens en lugar de 45.000: diez veces menos, y además la respuesta suele ser más precisa porque el modelo no se pierde entre páginas irrelevantes.',
        ],
      },
      {
        h: 'Cómo comprobar cuánto ocupas',
        p: [
          'Pega en el contador de tokens las instrucciones, el documento y el historial por separado y anota cada cifra. Suma la longitud máxima que esperas de la respuesta y compáralo con la ventana del modelo que vas a usar. Si te quedas a menos de un 20 % del límite, reduce contenido.',
          'Repite la comprobación cuando cambies las instrucciones o amplíes la función. Una pequeña mejora del prompt puede añadir cientos de tokens que se multiplican por cada turno y por cada usuario.',
        ],
      },
    ],
  },
  {
    slug: 'elegir-modelo-de-lenguaje',
    title: 'Cómo elegir un modelo de lenguaje para tu proyecto: criterios y método de prueba',
    description: 'Criterios para comparar modelos de lenguaje por calidad, costo, velocidad, privacidad y fiabilidad, con un método sencillo de prueba con tus propios ejemplos.',
    published: '2026-11-25',
    tools: ['llm-cost', 'token-counter'],
    intro: [
      'Cada pocos meses aparecen nuevos modelos de lenguaje y las clasificaciones públicas cambian. Elegir el que parece «mejor» en una tabla general es mala idea: el mejor para escribir poesía puede ser mediocre para extraer datos de facturas. Lo que importa es cómo se comporta con tu tarea concreta y a qué costo.',
      'Esta guía no recomienda modelos ni cita precios, porque envejecen enseguida. En su lugar ofrece los criterios que conviene comparar y un método de prueba que puedes repetir cada vez que salga una opción nueva.',
    ],
    sections: [
      {
        h: 'Los siete criterios que comparar',
        ul: [
          'Calidad en tu tarea: si resuelve bien lo que tú necesitas, medido con tus ejemplos y no con pruebas ajenas.',
          'Costo por tokens de entrada y de salida, y cuánto sube con tu volumen real.',
          'Velocidad: el tiempo hasta la primera palabra y la rapidez con que escribe el resto. En una app interactiva importa mucho.',
          'Tamaño de la ventana de contexto, si trabajas con documentos largos o conversaciones extensas.',
          'Privacidad: qué hace el proveedor con tus datos, si los guarda, durante cuánto tiempo y si los usa para entrenar.',
          'Fiabilidad: disponibilidad del servicio, límites de peticiones por minuto y estabilidad de las respuestas.',
          'Funciones técnicas: salida en formato JSON, uso de herramientas externas, soporte de imágenes o de idiomas concretos.',
        ],
      },
      {
        h: 'El método de prueba con tus propios ejemplos',
        ol: [
          'Reúne entre veinte y cincuenta casos reales o muy parecidos a los reales, con la respuesta que consideras correcta.',
          'Define cómo vas a puntuar: acierta o no acierta, o una nota de uno a cinco según criterios que escribas antes de empezar.',
          'Ejecuta los mismos casos, con el mismo prompt, en dos o tres modelos candidatos.',
          'Puntúa las respuestas sin mirar de qué modelo vienen, si es posible, para evitar sesgos.',
          'Anota también los tokens consumidos y el tiempo de cada respuesta.',
        ],
      },
      {
        h: 'Cómo interpretar los resultados',
        p: [
          'Con los resultados en una tabla, calcula tres cifras por modelo: el porcentaje de acierto, el costo medio por caso y la latencia media. Rara vez un modelo gana en las tres.',
          'Si uno acierta un 92 % y cuesta cinco veces más que otro que acierta un 88 %, la decisión depende de lo que cueste un error en tu proyecto. Si cada fallo supone una queja de un cliente, quizá compense pagar más. Si el resultado lo revisa siempre una persona, el modelo más barato puede ser suficiente.',
        ],
      },
      {
        h: 'Un ejemplo de decisión con números',
        p: [
          'Imagina que clasificas 40.000 mensajes al mes con 400 tokens de entrada y 20 de salida cada uno. Un modelo pequeño, con un precio ficticio de 0,5 por millón de entrada y 2 de salida, cuesta 8 más 1,6, unos 9,60 al mes. Un modelo grande, con 3 y 15, cuesta 48 más 12, es decir, 60 al mes.',
          'Si en tu prueba los dos aciertan casi igual en esta tarea tan sencilla, usar el grande es pagar seis veces más sin ganar nada. Si el pequeño falla de forma notable, quizá prefieras el grande o una solución mixta: el pequeño primero y el grande solo cuando el pequeño dude.',
        ],
      },
      {
        h: 'Privacidad y datos sensibles',
        p: [
          'Antes de enviar datos de clientes, contratos o información médica o financiera a un proveedor, lee su política de tratamiento de datos. Comprueba si guarda las conversaciones, cuánto tiempo, en qué país y si ofrece condiciones específicas para empresas.',
          'Si la información es muy sensible, considera anonimizarla antes de enviarla o usar una opción que se ejecute en tu propia infraestructura. Esta decisión no se puede deshacer después de enviar los datos, así que conviene tomarla al principio.',
        ],
      },
      {
        h: 'Preguntas que conviene hacer al proveedor',
        ul: [
          '¿Guardáis las peticiones y respuestas? ¿Durante cuánto tiempo y con qué fin?',
          '¿Se usan mis datos para entrenar modelos? ¿Puedo desactivarlo y hay un acuerdo escrito que lo garantice?',
          '¿Qué ocurre si el servicio se cae? ¿Hay compromiso de disponibilidad y un historial público de incidencias?',
          '¿Con qué antelación avisáis de cambios de precio o de la retirada de un modelo?',
          '¿Hay un límite de gasto configurable en la cuenta y alertas de consumo?',
        ],
      },
      {
        h: 'Revisa la decisión de vez en cuando',
        p: [
          'Un modelo que fue la mejor opción hace seis meses puede no serlo hoy. Guarda tus ejemplos de prueba y repite la comparación cuando aparezca un candidato interesante o cambien los precios. Como los ejemplos ya están preparados, el ejercicio lleva una tarde y puede ahorrarte mucho dinero.',
          'Evita además quedar atado a un único proveedor. Mantén el código que llama al modelo en un solo lugar para poder cambiarlo sin reescribir toda la aplicación.',
        ],
      },
    ],
  },
  {
    slug: 'glosario-ia',
    title: 'Glosario de inteligencia artificial: 38 términos explicados sin complicaciones',
    description: 'Definiciones breves y claras de los términos más usados al trabajar con modelos de lenguaje: token, prompt, contexto, alucinación, temperatura, API y muchos más.',
    published: '2026-11-25',
    tools: ['token-counter', 'prompt-generator'],
    intro: [
      'La inteligencia artificial generativa viene con un vocabulario propio que puede resultar confuso al empezar. Muchos de estos términos aparecen en las páginas de precios, en la documentación de los proveedores y en las conversaciones sobre cómo usar bien una herramienta.',
      'Este glosario reúne 38 conceptos agrupados por temas, con definiciones breves y sin jerga innecesaria. Puedes leerlo de principio a fin o usarlo como referencia cuando te cruces con una palabra que no conoces.',
    ],
    sections: [
      {
        h: 'Cómo funciona un modelo de lenguaje',
        ul: [
          'Modelo de lenguaje: programa entrenado con grandes cantidades de texto para predecir qué texto continúa a otro. Es la base de los asistentes conversacionales.',
          'Parámetros: los valores internos que el modelo ajusta durante el entrenamiento. Un número mayor suele implicar más capacidad, pero también más costo.',
          'Entrenamiento: el proceso en el que el modelo aprende patrones a partir de datos. Ocurre antes de que lo uses y no cambia con tus conversaciones.',
          'Inferencia: el momento en que el modelo genera una respuesta a tu petición. Es lo que se cobra por tokens.',
          'Token: la unidad de texto que procesa el modelo, de unos cuatro caracteres de media.',
          'Tokenizador: el programa que divide el texto en tokens antes de que el modelo lo lea.',
          'Ventana de contexto: la cantidad máxima de tokens que el modelo puede tener presentes a la vez, sumando entrada y salida.',
          'Alucinación: respuesta que parece correcta pero contiene datos inventados o falsos. Obliga a verificar la información importante.',
        ],
      },
      {
        h: 'Cómo hablar con el modelo',
        ul: [
          'Prompt: el texto de instrucciones y datos que envías al modelo para obtener una respuesta.',
          'Prompt del sistema: instrucciones fijas que define quien construye la aplicación y que orientan el comportamiento del modelo en toda la conversación.',
          'Rol: la identidad que se le pide adoptar, como «editor» o «profesor», para orientar el estilo de la respuesta.',
          'Contexto: la información adicional que le das para que responda bien, como documentos, datos o ejemplos.',
          'Ejemplos en el prompt: casos resueltos que se incluyen para mostrar el formato deseado. También se llama aprendizaje con ejemplos.',
          'Temperatura: ajuste que controla cuánto varían las respuestas. Valores bajos dan respuestas más predecibles y valores altos, más creativas.',
          'Longitud máxima de salida: el tope de tokens que el modelo puede generar en una respuesta.',
          'Formato estructurado: respuesta con una forma fija, como un JSON, para que otro programa pueda leerla.',
        ],
      },
      {
        h: 'Costos y uso por API',
        ul: [
          'API: la puerta de acceso que permite a un programa conectarse a un modelo y enviarle peticiones automáticamente.',
          'Tokens de entrada: los que envías, incluyendo instrucciones, historial y datos. Se cobran a un precio por millón.',
          'Tokens de salida: los que genera el modelo. Suelen costar varias veces más que los de entrada.',
          'Clave de API: la contraseña que identifica tu cuenta ante el proveedor. Debe mantenerse en secreto y nunca publicarse en un repositorio.',
          'Límite de peticiones: el número máximo de llamadas por minuto que permite el proveedor. Si lo superas, recibes un error temporal.',
          'Latencia: el tiempo que tarda en llegar la respuesta desde que envías la petición.',
          'Caché de prompts: función que cobra menos por la parte repetida de un prompt en peticiones sucesivas.',
          'Procesamiento por lotes: envío de muchas peticiones no urgentes juntas, a menudo con descuento, a cambio de esperar la respuesta.',
        ],
      },
      {
        h: 'Técnicas y conceptos avanzados',
        ul: [
          'Ajuste fino: entrenamiento adicional de un modelo con tus propios ejemplos para especializarlo en una tarea.',
          'Recuperación de información: técnica que busca los fragmentos relevantes de tus documentos y los añade al prompt, en lugar de enviarlos enteros.',
          'Embedding: representación numérica de un texto que permite comparar su significado con otros y buscar contenidos parecidos.',
          'Agente: sistema que usa un modelo para decidir pasos y utilizar herramientas externas, como buscar datos o ejecutar acciones.',
          'Multimodal: modelo capaz de trabajar con varios tipos de contenido, por ejemplo texto e imágenes.',
          'Código abierto: modelo cuyos pesos se publican para que cualquiera pueda descargarlo y ejecutarlo en su propio equipo.',
          'Sesgo: tendencia del modelo a reproducir los prejuicios presentes en los datos con los que se entrenó.',
          'Evaluación: proceso de medir la calidad del modelo con un conjunto de ejemplos conocidos. Es la forma fiable de comparar opciones.',
        ],
      },
      {
        h: 'Seguridad y buenas prácticas',
        ul: [
          'Inyección de prompt: ataque en el que un texto malicioso, escondido en un documento o página, intenta cambiar las instrucciones del modelo.',
          'Guardarraíles: reglas y filtros que limitan lo que el modelo puede responder o hacer en una aplicación.',
          'Datos personales: información que identifica a una persona, como nombre, correo o documento. Requieren cuidado al enviarlos a un proveedor externo.',
          'Anonimización: eliminar o sustituir los datos personales antes de enviar un texto al modelo.',
          'Registros: copia de las peticiones y respuestas que guarda una aplicación para revisar errores. Conviene limitar qué datos incluyen y cuánto tiempo se conservan.',
          'Revisión humana: comprobación de las respuestas del modelo por una persona antes de usarlas, imprescindible cuando un error tiene consecuencias.',
        ],
      },
    ],
  },
];
