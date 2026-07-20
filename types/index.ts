/** Categorías disponibles para los productos del menú */
export type ProductCategory = 'cafes' | 'bebidas-frias' | 'panaderia' | 'postres';

/** Badge decorativo para destacar productos */
export type ProductBadge = 'Nuevo' | 'Más vendido' | string;

/** Producto del catálogo de Café de Flores */
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  /** Precio original antes de descuento (se muestra tachado) */
  originalPrice?: number;
  category: ProductCategory;
  /** Ruta de imagen del producto */
  image: string;
  /** Alt text descriptivo para la imagen */
  imageAlt: string;
  badge?: ProductBadge;
}

/** Categoría para los tabs de filtro */
export interface CategoryTab {
  id: ProductCategory | 'todos';
  label: string;
}

/** Testimonio de un cliente */
export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
}

/** Razón / propuesta de valor */
export interface ValueProp {
  icon: string;
  title: string;
  description: string;
}

/** Horario de un día */
export interface ScheduleEntry {
  day: string;
  hours: string;
}

/** Datos de contacto del negocio */
export interface BusinessInfo {
  address: string;
  phone: string;
  email: string;
  mapEmbedUrl: string;
  schedule: ScheduleEntry[];
}

/** Mensaje del chatbot FAQ */
export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

/** Regla FAQ para el chatbot basado en reglas */
export interface FAQRule {
  keywords: string[];
  response: string;
}

/** Estado del formulario de contacto */
export interface ContactFormState {
  status: 'idle' | 'submitting' | 'success' | 'error';
  message: string;
}

/** Datos del formulario de contacto */
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

/** Respuesta de la API de contacto */
export interface ContactApiResponse {
  success: boolean;
  message: string;
}

/** Datos del formulario de newsletter */
export interface NewsletterFormData {
  email: string;
}
