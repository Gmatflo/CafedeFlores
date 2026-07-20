import type { Testimonial, ValueProp, BusinessInfo, FAQRule } from '@/types';

/** Testimonios de clientes */
export const testimonials: Testimonial[] = [
  {
    id: 'testimonio-1',
    quote:
      'Café de Flores se convirtió en mi oficina favorita. El café de especialidad es increíble y el ambiente te hace querer quedarte todo el día.',
    name: 'Valentina Reyes',
    role: 'Diseñadora freelance',
  },
  {
    id: 'testimonio-2',
    quote:
      'Los croissants recién horneados con un flat white… no hay mejor forma de empezar la mañana. ¡El equipo siempre te recibe con una sonrisa!',
    name: 'Andrés Morales',
    role: 'Arquitecto',
  },
  {
    id: 'testimonio-3',
    quote:
      'Buscaba un lugar con buen café de verdad y lo encontré. Los granos de origen y el tueste propio marcan una diferencia enorme.',
    name: 'Camila Torres',
    role: 'Sommelier de café',
  },
];

/** Propuestas de valor — "Por qué elegirnos" */
export const valueProps: ValueProp[] = [
  {
    icon: '🌱',
    title: 'Granos de Origen',
    description:
      'Seleccionamos granos de las mejores fincas de Latinoamérica y África.',
  },
  {
    icon: '🔥',
    title: 'Tueste Propio',
    description:
      'Tostamos en pequeños lotes cada semana para frescura máxima.',
  },
  {
    icon: '💰',
    title: 'Precio Justo',
    description:
      'Café de especialidad accesible, sin comprometer la calidad.',
  },
  {
    icon: '🪴',
    title: 'Ambiente Único',
    description:
      'Un espacio diseñado para que trabajes, leas o disfrutes en calma.',
  },
];

/** Información del negocio (ubicación, horarios, contacto) */
export const businessInfo: BusinessInfo = {
  address: 'Av. José Pardo 123, Miraflores, Lima, Perú',
  phone: '+51 936 028 001',
  email: 'hola@cafedeflores.pe',
  /**
   * URL de embed de Google Maps.
   * Para cambiar la ubicación, actualiza las coordenadas en la URL
   * o reemplaza con la URL de embed de tu negocio desde Google Maps.
   * También puedes usar la variable de entorno NEXT_PUBLIC_MAPS_EMBED_URL.
   */
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.5551008817756!2d-77.03057918464866!3d-12.122030740802601!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c8504c8d3ffb%3A0xf32c8d8d0b6ca6cf!2sAv.%20Jos%C3%A9%20Pardo%20123%2C%20Miraflores%2C%20Lima%2C%20Per%C3%BA!5e0!3m2!1ses!2spe!4v1700000000000',
  schedule: [
    { day: 'Lunes a Viernes', hours: '7:00 AM — 9:00 PM' },
    { day: 'Sábado', hours: '8:00 AM — 10:00 PM' },
    { day: 'Domingo', hours: '8:00 AM — 6:00 PM' },
  ],
};

/** Reglas FAQ para el chatbot basado en reglas */
export const faqRules: FAQRule[] = [
  {
    keywords: ['horario', 'horarios', 'hora', 'abren', 'cierran', 'abierto', 'abierta'],
    response:
      '⏰ Nuestros horarios son:\n• Lunes a Viernes: 7:00 AM — 9:00 PM\n• Sábado: 8:00 AM — 10:00 PM\n• Domingo: 8:00 AM — 6:00 PM',
  },
  {
    keywords: ['ubicación', 'dirección', 'donde', 'dónde', 'llegar', 'mapa', 'están'],
    response:
      '📍 Estamos en Av. José Pardo 123, Miraflores, Lima, Perú. ¡Puedes ver el mapa en nuestra sección de Ubicación!',
  },
  {
    keywords: ['pedir', 'pedido', 'ordenar', 'orden', 'delivery', 'domicilio', 'llevar'],
    response:
      '🛵 Puedes hacer tu pedido por WhatsApp directamente. Usa el botón de WhatsApp en nuestra página o escríbenos al número que aparece abajo. ¡Respondemos rápido!',
  },
  {
    keywords: ['menú', 'menu', 'carta', 'productos', 'café', 'cafe', 'tienen'],
    response:
      '☕ Tenemos cafés de especialidad, bebidas frías, panadería artesanal y postres caseros. ¡Revisa nuestra sección de Menú para ver todo el catálogo con precios!',
  },
  {
    keywords: ['precio', 'precios', 'costo', 'cuánto', 'cuanto', 'vale'],
    response:
      '💰 Nuestros precios van desde $2.80 (espresso) hasta $6.50 (postres premium). Puedes ver todos los precios actualizados en la sección de Menú.',
  },
  {
    keywords: ['wifi', 'internet', 'conectar'],
    response:
      '📶 ¡Sí! Tenemos WiFi gratuito de alta velocidad. La contraseña te la damos al hacer tu primer pedido.',
  },
  {
    keywords: ['reserva', 'reservar', 'mesa', 'evento', 'grupo'],
    response:
      '📅 Para reservas o eventos especiales, escríbenos por WhatsApp o al correo hola@cafeaurora.mx y con gusto te ayudamos.',
  },
  {
    keywords: ['vegano', 'vegetariano', 'sin gluten', 'alergia', 'intolerante', 'lactosa', 'leche vegetal'],
    response:
      '🌿 Ofrecemos leche de avena, almendra y soya sin costo extra. También tenemos opciones sin gluten — pregunta por ellas al hacer tu pedido.',
  },
  {
    keywords: ['hola', 'buenos días', 'buenas tardes', 'hey', 'hi'],
    response:
      '¡Hola! ☕ Bienvenido a Café de Flores. ¿En qué puedo ayudarte? Puedo informarte sobre nuestros horarios, ubicación, menú o cómo hacer un pedido.',
  },
  {
    keywords: ['gracias', 'genial', 'perfecto', 'ok'],
    response:
      '¡Con gusto! Si necesitas algo más, aquí estoy. También puedes hablar con nosotros directamente por WhatsApp. ☕',
  },
];

/** Respuesta de fallback cuando no se encuentra una regla */
export const fallbackResponse =
  'No estoy seguro de cómo responder a eso 🤔. ¿Te gustaría hablar con una persona? Puedes contactarnos directamente por WhatsApp.';

/** Imágenes para la galería */
export const galleryImages = [
  {
    src: '/images/gallery/local-1.jpg',
    alt: 'Interior con iluminación cálida',
  },
  {
    src: '/images/gallery/local-2.jpg',
    alt: 'Barra de café con máquina de espresso',
  },
  {
    src: '/images/gallery/local-3.jpg',
    alt: 'Zona de mesas junto a la ventana con plantas',
  },
  {
    src: '/images/gallery/local-4.jpg',
    alt: 'Arte latte siendo preparado por barista',
  },
  {
    src: '/images/gallery/local-5.jpg',
    alt: 'Detalle de granos de café recién tostados',
  },
  {
    src: '/images/gallery/local-6.jpg',
    alt: 'Vitrina de postres y panadería artesanal',
  },
];
