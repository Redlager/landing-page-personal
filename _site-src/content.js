const projects = [
  {
    slug: 'sv-abogadas', name: 'S&V Abogadas', category: 'Sitio institucional',
    title: 'Desarrollo web para estudios jurídicos en WordPress | S&V Abogadas',
    h1: 'Una web institucional para S&V Abogadas',
    description: 'Diseñamos el sitio de S&V Abogadas en WordPress para presentar al estudio jurídico en una página que se adapta a celulares y computadoras.',
    summary: 'Sitio institucional en WordPress para presentar al estudio jurídico en celulares y computadoras.',
    image: 'sv-abogadas.webp', alt: 'Identidad de S&V Abogadas, estudio jurídico',
    tech: ['WordPress'], services: ['desarrollo-web'],
    external: 'https://svabogadas.com.ar/', action: 'Visitar sitio',
    context: 'Una recomendación profesional suele llegar con un nombre. Quien busca al estudio desde el celular necesita reconocerlo y encontrar una presentación clara en un lugar propio.',
    problem: 'En una página para abogados, una composición pensada solo para escritorio puede obligar a ampliar el texto o desplazarse hacia los costados para leer.',
    solution: 'Desarrollamos el sitio en WordPress, con un diseño adaptable y una estructura de contenidos orientada a que los buscadores puedan interpretar las páginas.',
    features: ['Presentación institucional con la identidad del estudio.', 'Distribución de textos e imágenes adaptable al ancho de pantalla.', 'Gestión del contenido con el editor de WordPress.'],
    result: 'El trabajo dio como resultado un sitio institucional que el estudio puede actualizar desde WordPress sin editar el código de cada página.'
  },
  {
    slug: 'chatbot-whatsapp-ia', name: 'Bot de WhatsApp con IA', category: 'Automatización de atención al cliente',
    title: 'Chatbot de WhatsApp con IA en Python | CoderNeural',
    h1: 'Un bot de WhatsApp que sabe cuándo pasar la conversación al equipo',
    description: 'El asistente de CoderNeural responde preguntas sobre servicios, recuerda los últimos mensajes y deja de contestar cuando la consulta pasa a una persona.',
    summary: 'Asistente que mantiene el contexto del chat y deriva la consulta al equipo cuando se necesita atención personal.',
    image: 'chatbot-whatsapp-ia.webp', alt: 'Marca de CoderNeural, creadora del asistente de WhatsApp',
    tech: ['Python', 'FastAPI', 'PyWa', 'Groq', 'PostgreSQL'], services: ['inteligencia-artificial', 'desarrollo-apis'],
    action: 'Probar bot',
    context: 'Una consulta por WhatsApp rara vez termina con la primera respuesta. Si alguien pregunta por una página web y después escribe «¿Y si ya tengo dominio?», el asistente necesita entender a qué se refiere.',
    problem: 'Responder cada mensaje por separado obliga a repetir información. Y si una persona del equipo toma la conversación mientras el bot sigue activo, el cliente puede recibir dos respuestas distintas.',
    solution: 'Antes de responder, el asistente recupera los últimos mensajes del chat. Cuando el usuario pide hablar con una persona, el sistema avisa al equipo y pausa las respuestas automáticas en esa conversación.',
    features: ['Respuestas en lenguaje natural con contexto de los mensajes recientes.', 'Derivación a una persona con aviso al equipo y pausa del bot.', 'Consulta del historial y de estadísticas de atención desde la API.'],
    stack: ['PyWa conecta WhatsApp con la aplicación en Python. FastAPI expone las funciones de gestión de conversaciones.', 'Groq ejecuta el modelo GPT-OSS 20B para redactar respuestas a partir del contexto del chat.', 'PostgreSQL guarda los mensajes y el estado de atención de cada conversación.'],
    result: 'El equipo puede retomar una consulta en el mismo chat y revisar lo que ya se habló. Para probar el asistente, preguntale por un servicio y hacé una segunda pregunta sobre ese tema sin repetir su nombre.'
  },
  {
    slug: 'planuki', name: 'Planuki', category: 'Aplicación web',
    title: 'Planuki, agenda de eventos en Misiones | CoderNeural',
    h1: 'Planuki, una agenda para descubrir qué hacer en Misiones',
    description: 'Planuki reúne eventos de Misiones en una agenda con filtros, mapa y fichas que permiten consultar cada función y sumarla al calendario.',
    summary: 'Agenda de eventos en Misiones con búsqueda por fecha y localidad, mapa y acceso al calendario.',
    image: 'planuki.webp', alt: 'Planuki · Qué hacer en Misiones',
    external: 'https://planukimisiones.com.ar/', action: 'Visitar sitio',
    tech: ['Next.js', 'TypeScript', 'Fastify', 'PostgreSQL'], services: ['desarrollo-web', 'desarrollo-apis'],
    context: 'Para elegir un plan de fin de semana suele importar tanto la actividad como la distancia y el horario. Una misma propuesta puede tener varias funciones en días o lugares distintos.',
    problem: 'Cuando la información está repartida entre publicaciones, comparar opciones implica abrir varios enlaces y comprobar a qué fecha corresponde cada horario.',
    solution: 'Separamos la información general de cada evento de los datos de sus funciones. Así, una persona puede filtrar la agenda, ubicar una propuesta en el mapa y guardar el horario que eligió.',
    features: ['Búsqueda de actividades por fecha, localidad y categoría.', 'Vista de mapa para explorar eventos con ubicación disponible.', 'Fichas con fechas, lugares y enlaces a la fuente cuando está disponible.', 'Opción de agregar una función al calendario.'],
    stack: ['Next.js y TypeScript generan la agenda y las fichas de eventos. Tailwind CSS adapta la interfaz a distintos tamaños de pantalla.', 'Leaflet permite explorar ubicaciones en el mapa.', 'Fastify sirve la API de eventos. Prisma conecta el backend con PostgreSQL para consultar fechas, lugares y categorías.'],
    result: 'Desde la misma agenda se puede buscar una actividad, comparar sus funciones y guardar la elegida en el calendario sin volver a escribir el horario.'
  },
  {
    slug: 'pockettune', name: 'PocketTune', category: 'Herramienta de escritorio para Android',
    title: 'PocketTune, ajustes de Android con Python y ADB | CoderNeural',
    h1: 'PocketTune permite revisar y ajustar Android sin acceso root',
    description: 'PocketTune conecta una computadora con un teléfono Android autorizado, presenta un plan de ajustes y genera un informe para comparar el estado del dispositivo.',
    summary: 'Herramienta de consola para revisar ajustes de Android y comparar el estado del teléfono antes y después de los cambios.',
    image: 'pockettune.webp', alt: 'Visor de informes de PocketTune con el selector de archivos de evaluación',
    tech: ['Python', 'ADB', 'JavaScript'], services: ['desarrollo-apis'],
    context: 'Al ajustar un teléfono Android desde una computadora, conviene conocer los valores originales y saber qué operaciones se pueden deshacer antes de aceptar un cambio.',
    problem: 'Una secuencia de comandos manuales dificulta reconstruir qué se modificó. Además, algunos ajustes se pueden restaurar y otras operaciones, como la limpieza de caché, no se pueden revertir por completo.',
    solution: 'Creamos una herramienta de consola que comprueba la conexión, registra el estado inicial y muestra un plan para su aprobación. Después de probar el teléfono, se puede solicitar la restauración de los ajustes compatibles o generar un informe comparativo.',
    features: ['Comprobación del dispositivo autorizado antes de aplicar ajustes.', 'Selección individual de aplicaciones candidatas a desinstalación para el usuario del teléfono.', 'Opciones para ajustar las animaciones o mantener su configuración original.', 'Visor local para comparar la memoria disponible, los paquetes activos y la configuración registrada.'],
    stack: ['Python organiza las comprobaciones, la confirmación de cambios y la generación de informes.', 'Android Debug Bridge (ADB) comunica la computadora con el dispositivo autorizado.', 'El visor usa HTML, CSS y JavaScript para leer el informe en formato Markdown.'],
    result: 'El informe documenta qué cambió entre dos mediciones. La memoria disponible y la cantidad de paquetes activos describen el estado del teléfono en esos momentos, pero no demuestran por sí solas una mejora de velocidad.'
  }
];

const overview = {
  name: 'Servicios', h1: 'Servicios de software para empresas y pymes',
  title: 'Servicios de software e IA en Misiones | CoderNeural',
  description: 'Desde Posadas trabajamos con empresas de Argentina para crear sitios web, automatizar consultas y conectar los sistemas que usan todos los días.',
  problem: 'Si tus clientes no encuentran información, tu equipo repite respuestas o los pedidos se cargan dos veces, conviene identificar dónde se pierde tiempo antes de elegir una herramienta.',
  use: 'Un comercio puede empezar por publicar su catálogo, incorporar un asistente para preguntas frecuentes y conectar luego los pedidos con su sistema de gestión. Cada etapa puede evaluarse por separado.',
  method: 'Recorremos una tarea real con tu equipo. Definimos qué parte conviene resolver primero, acordamos el alcance y probamos la solución con situaciones cotidianas antes de ponerla en uso.',
  tech: 'Usamos WordPress para sitios editables, Angular para interfaces, Python para automatizaciones y Node.js para conectar aplicaciones.',
  faq: [
    ['¿Cómo sé qué servicio necesito?', 'Contanos qué intenta hacer tu cliente o tu equipo, dónde se traba y qué herramientas usa hoy. Con eso podemos identificar por dónde empezar.'],
    ['¿Podemos trabajar a distancia?', 'Sí. Tenemos base en Posadas, Misiones, y trabajamos de forma remota.']
  ]
};

const services = [
  {
    slug: 'desarrollo-web', name: 'Desarrollo web',
    h1: 'Desarrollo web en Posadas para empresas y pymes',
    title: 'Desarrollo web en Posadas, Misiones | CoderNeural',
    description: 'Diseñamos páginas web, sitios institucionales y aplicaciones para que tus clientes entiendan qué ofrecés y puedan hacer una consulta desde el celular.',
    problem: 'Si para explicar tus servicios tenés que reenviar fotos, mensajes y archivos, una web puede reunir esa información en una dirección que puedas compartir y mantener al día.',
    items: ['Landing pages para presentar una oferta con una acción clara.', 'Sitios institucionales con secciones para servicios, equipo y contacto.', 'Aplicaciones web para tareas como gestionar pedidos o consultar estados.'],
    use: 'Un estudio profesional puede explicar sus áreas de trabajo en una web institucional. Si además necesita que cada cliente consulte sus trámites con acceso individual, conviene evaluar una aplicación.',
    method: 'Definimos qué debería poder hacer la persona que llega al sitio. Ordenamos los contenidos, revisamos un diseño para celular y escritorio y comprobamos navegación, enlaces y carga antes de publicar.',
    tech: 'WordPress permite editar textos e imágenes. Para aplicaciones con cuentas o reglas propias podemos combinar Angular con Node.js y NestJS.',
    faq: [
      ['¿Necesito una landing o un sitio completo?', 'Una landing sirve para una campaña con un objetivo puntual. Si ofrecés varios servicios, las páginas individuales permiten explicarlos y compartir cada enlace por separado.'],
      ['¿Voy a poder cambiar los textos?', 'Si necesitás hacer cambios frecuentes, podemos acordar qué secciones administrar desde WordPress y cuáles requieren desarrollo.']
    ]
  },
  {
    slug: 'inteligencia-artificial', name: 'Inteligencia artificial',
    h1: 'Inteligencia artificial para empresas',
    title: 'IA para empresas y chatbots de WhatsApp | CoderNeural',
    description: 'Creamos asistentes virtuales personalizados y automatizamos procesos para que tu equipo encuentre información y atienda consultas repetidas por WhatsApp.',
    problem: 'Cuando las respuestas están repartidas entre documentos y chats, cada persona tiene que buscarlas de nuevo. Un asistente puede consultar las fuentes acordadas y preparar una respuesta para revisión.',
    items: ['Desarrollo de chatbots para WhatsApp con criterios de derivación al equipo.', 'Asistentes internos para consultar documentación de la empresa.', 'Integración de IA para clasificar consultas y preparar resúmenes.'],
    use: 'Una pyme de Misiones que recibe pedidos de presupuesto puede clasificar mensajes por servicio y detectar qué datos faltan. La cotización final queda en manos del equipo comercial.',
    method: 'Elegimos una tarea repetida, delimitamos las fuentes permitidas y probamos preguntas frecuentes y ambiguas. Revisamos los errores con tu equipo y definimos cuándo debe intervenir una persona.',
    tech: 'Python conecta el asistente con tus herramientas. Podemos usar Groq para generar texto y PostgreSQL para guardar los registros que se acuerden.',
    faq: [
      ['¿Qué pasa si la IA no tiene la respuesta?', 'Puede equivocarse. Por eso definimos qué temas puede responder, en cuáles debe pedir aclaraciones y qué consultas se pasan a una persona.'],
      ['¿Hace falta compartir todas las conversaciones?', 'Para evaluar el caso podemos empezar con preguntas de ejemplo sin datos personales y documentación seleccionada por tu equipo.']
    ]
  },
  {
    slug: 'desarrollo-apis', name: 'Desarrollo de APIs',
    h1: 'Desarrollo de APIs e integración de sistemas',
    title: 'Desarrollo de APIs y backend a medida | CoderNeural',
    description: 'Conectamos aplicaciones, bases de datos y herramientas de gestión para que un pedido o una actualización se registre sin volver a cargar la misma información.',
    problem: 'Cuando ventas y administración usan programas separados, copiar datos a mano puede generar duplicados y versiones distintas del mismo pedido. Una API define cómo intercambian información esos programas.',
    items: ['Diseño de arquitectura de software y reglas de acceso a los datos.', 'Desarrollo backend a medida para procesar operaciones y validar información.', 'Integración con servicios externos y manejo de fallas de comunicación.'],
    use: 'Una distribuidora puede enviar pedidos de su tienda al sistema de gestión y devolver el estado del envío a la web. Si la conexión se corta, hay que distinguir un reintento de una venta nueva.',
    method: 'Revisamos qué conexiones permite cada proveedor, definimos qué sistema controla cada dato y documentamos el intercambio. Probamos operaciones válidas, errores y reintentos antes de conectar los entornos reales.',
    tech: 'Node.js con NestJS o Python permiten implementar las reglas de intercambio. PostgreSQL permite relacionar registros y controlar qué datos se guardan juntos.',
    faq: [
      ['¿Se puede integrar un sistema antiguo?', 'Depende de los accesos que permita. Revisamos si ofrece una API, exportaciones de archivos u otra conexión autorizada por el proveedor.'],
      ['¿Qué necesitan para evaluar la integración?', 'Los nombres de las herramientas, un ejemplo sin datos sensibles de lo que querés transferir y, si existe, la documentación técnica. No envíes contraseñas por WhatsApp.']
    ]
  }
];

module.exports = { projects, services, overview };
