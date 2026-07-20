# Café de Flores — Landing Page & Menu

Este es un proyecto construido con [Next.js](https://nextjs.org/) (App Router), TypeScript, y Tailwind CSS (v4) para **Café Aurora**, una cafetería de especialidad.

## 🚀 Tecnologías

- **Framework**: Next.js 14+ (App Router)
- **Lenguaje**: TypeScript estricto
- **Estilos**: Tailwind CSS (v4) con Custom Theme (`@theme inline`)
- **Fuentes**: `next/font` (Fraunces & Inter)
- **Emails**: Resend API (para el formulario de contacto)

## 📦 Estructura del Proyecto

- `app/`: Rutas, Layout principal y API endpoints (`/api/contact`, `/api/newsletter`).
- `components/`: Componentes UI reutilizables (Navbar, Hero, MenuSection, ChatbotWidget, etc.).
- `data/`: Datos estáticos del sitio, catálogo de productos y reglas del chatbot.
- `hooks/`: Custom hooks, incluyendo el hook desacoplado del chatbot (`useChatbot.ts`).
- `lib/`: Utilidades (generador de enlaces de WhatsApp).
- `types/`: Definiciones de interfaces TypeScript globales.
- `public/`: Assets estáticos (imágenes de galería y productos).

## 🛠️ Configuración Local

1. Instala las dependencias:
   ```bash
   npm install
   ```

2. Configura las variables de entorno:
   Copia el archivo `.env.example` y renómbralo a `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Asegúrate de llenar los valores necesarios (API key de Resend, Número de WhatsApp).

3. Corre el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## ☁️ Despliegue en Vercel

La forma más sencilla de desplegar esta aplicación es a través de [Vercel](https://vercel.com/):

1. Sube tu repositorio a GitHub.
2. Entra a Vercel y selecciona "Add New Project".
3. Importa tu repositorio de GitHub.
4. En la sección "Environment Variables", agrega:
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL`
   - `CONTACT_EMAIL`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`
5. Haz clic en "Deploy".

Para configurar el dominio personalizado, revisa el archivo `GUIA-CLIENTE.md` que incluye instrucciones detalladas de DNS.

## 🤖 Chatbot

El componente `ChatbotWidget` actualmente utiliza un motor basado en reglas (FAQ) definido en `data/site-content.ts`. La arquitectura en `hooks/useChatbot.ts` está diseñada para ser fácilmente reemplazable por una integración real con una API (como OpenAI o Claude) en el futuro, modificando únicamente la función `getResponse`.
