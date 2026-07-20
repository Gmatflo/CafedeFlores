# ☕ Café de Flores

Una landing page moderna, elegante y totalmente responsive para una cafetería de especialidad. Este proyecto está pensado para mostrar la identidad de marca, destacar el menú, reforzar la confianza del cliente y convertir visitas en pedidos.

## ✨ Características

- Diseño moderno y visualmente atractivo
- Sección Hero con identidad de marca
- Catálogo de productos y menú destacado
- Testimonios de clientes
- Formulario de contacto y suscripción a newsletter
- Integración con WhatsApp para pedidos rápidos
- Ubicación, horarios y mapa embebido
- Chatbot de soporte basado en reglas

## 🛠️ Tecnologías utilizadas

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Resend para correos
- ESLint + Next.js config

## 📁 Estructura del proyecto

```text
app/              # Rutas, layout principal y API routes
components/      # Componentes reutilizables del sitio
data/            # Contenido estático, productos y reglas del chatbot
hooks/           # Hooks personalizados
lib/             # Utilidades auxiliares
public/          # Imágenes y assets estáticos
types/           # Tipos TypeScript
```

## ▶️ Inicio rápido

1. Instala las dependencias:

```bash
npm install
```

2. Crea tu archivo de variables de entorno:

```bash
cp .env.example .env.local
```

3. Completa las variables necesarias, por ejemplo:

```env
RESEND_API_KEY=tu_api_key
RESEND_FROM_EMAIL=tu_email_verificado
CONTACT_EMAIL=contacto@tuempresa.com
NEXT_PUBLIC_WHATSAPP_NUMBER=51999999999
NEXT_PUBLIC_MAPS_EMBED_URL=https://maps.google.com/...
```

4. Ejecuta el proyecto en modo desarrollo:

```bash
npm run dev
```

Abre http://localhost:3000 para ver la página.

## 🧪 Scripts disponibles

```bash
npm run dev     # inicia el servidor de desarrollo
npm run build   # genera la versión de producción
npm run start   # levanta la app compilada
npm run lint    # revisa el código con ESLint
```

## ☁️ Despliegue

Este proyecto está preparado para desplegarse en Vercel de forma rápida:

1. Sube el repositorio a GitHub
2. Crea un nuevo proyecto en Vercel
3. Importa el repositorio
4. Agrega las variables de entorno requeridas
5. Haz clic en Deploy

Para configurar un dominio personalizado, revisa el archivo [GUIA-CLIENTE.md](GUIA-CLIENTE.md).

## 🤖 Chatbot

El sitio incluye un chatbot basado en reglas para responder preguntas frecuentes sobre horarios, ubicación, menú y pedidos. La lógica está separada en hooks y datos para facilitar futuras integraciones con IA real.

## 📬 Contacto

Si quieres trabajar sobre este proyecto o adaptarlo a otro negocio, puedes escribir al correo de contacto del negocio o usar el formulario incluido en la web.

---

Hecho with love for Café de Flores. ☕🌿
