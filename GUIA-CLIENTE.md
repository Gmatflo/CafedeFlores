# Guía de Administración - Café Aurora

¡Hola! Esta guía está diseñada para que puedas administrar tu nueva página web fácilmente, sin necesidad de conocimientos técnicos. 

## 📝 1. Cómo editar los productos y precios del menú

Toda la información del menú vive en un solo archivo.
**Archivo a editar:** `data/products.ts`

### Ejemplo de cómo se ve un producto:
```typescript
{
  id: 'latte-vainilla',
  name: 'Latte de Vainilla',
  description: 'Espresso suave con leche y un toque de vainilla natural.',
  price: 5.00,
  originalPrice: 5.80, // Opcional: Si lo pones, se mostrará tachado junto al precio normal
  category: 'cafes',
  image: '/images/products/latte-vainilla.jpg',
  imageAlt: 'Latte de vainilla con espuma decorada',
  badge: '-14%', // Opcional: Etiqueta destacada (ej. 'Nuevo', 'Más vendido')
}
```

### ¿Qué puedes cambiar?
- **price**: Para cambiar el precio, solo modifica el número (ej. `price: 6.00`).
- **name** / **description**: Cambia el texto entre las comillas simples (`' '`).
- **Agregar un producto**: Copia el bloque de un producto existente, pégalo debajo, y cambia sus datos (asegúrate de que el `id` sea único, sin espacios).
- **Quitar un producto**: Simplemente borra el bloque entero (desde la `{` hasta la `},`).

---

## 🕒 2. Cómo cambiar la Información del Negocio (Horarios, Dirección, etc.)

**Archivo a editar:** `data/site-content.ts`

En este archivo encontrarás una sección llamada `businessInfo`:

```typescript
export const businessInfo = {
  address: 'Av. Revolución 234, Col. Centro, Ciudad de México',
  phone: '+52 55 1234 5678',
  email: 'hola@cafeaurora.mx',
  // ...
  schedule: [
    { day: 'Lunes a Viernes', hours: '7:00 AM — 9:00 PM' },
    { day: 'Sábado', hours: '8:00 AM — 10:00 PM' },
    { day: 'Domingo', hours: '8:00 AM — 6:00 PM' },
  ],
};
```
Solo modifica el texto entre comillas para actualizar tu dirección, correo o los días y horas de apertura. ¡Los cambios se reflejarán en toda la página (incluyendo el chatbot)!

---

## 📱 3. Cómo cambiar el número de WhatsApp

El número de WhatsApp NO está en el código para mayor seguridad. Está configurado en Vercel (la plataforma donde está alojada tu web) mediante algo llamado "Variables de Entorno".

Si necesitas cambiar el número en el futuro:
1. Entra a tu panel de Vercel.
2. Ve a Settings > Environment Variables.
3. Busca la variable `NEXT_PUBLIC_WHATSAPP_NUMBER`.
4. Edita el valor (ej. `5215512345678`, solo números, sin el signo `+`).
5. Vuelve a hacer un despliegue (Redeploy) para que aplique el cambio.

---

## 🖼️ 4. Cómo reemplazar las imágenes (Galería y Menú)

Tus imágenes viven en la carpeta `public/images/`. 
Para cambiar una foto:
1. Sube tu nueva foto a la carpeta correspondiente (`public/images/products/` para el menú o `public/images/gallery/` para el local).
2. Asegúrate de que el nombre coincida exactamente (ej. si subes `espresso.jpg`, reemplazará al actual) o, si cambiaste el nombre, actualízalo en `data/products.ts` o `data/site-content.ts` en la línea que dice `image: '/images/products/tufoto.jpg'`.

---

## ⚙️ 5. Configurar tu Dominio Propio (ej. cafeaurora.mx)

Una vez que compres tu dominio en GoDaddy, Namecheap u otro proveedor, sigue estos pasos para conectarlo a tu web en Vercel:

1. Ve al panel de control de Vercel > Settings > **Domains**.
2. Escribe tu dominio (ej. `cafeaurora.mx`) y dale a "Add".
3. Vercel te mostrará unos valores (registros **A** y **CNAME**).
4. Entra a la página donde compraste tu dominio (ej. GoDaddy) y ve a la configuración de DNS.
5. Agrega los registros que Vercel te dio:
   - Registro **A**: Nombre `@` -> Valor `76.76.21.21`
   - Registro **CNAME**: Nombre `www` -> Valor `cname.vercel-dns.com.`
6. Guarda y espera. Puede tardar unas horas en que el mundo entero reconozca el cambio y tu web aparezca en tu dominio.

---

## 🛠️ 6. Cambios mayores o Estructurales

Si necesitas:
- Agregar nuevas secciones a la página.
- Cambiar los colores de la marca.
- Agregar integraciones complejas (como pagos con tarjeta o un sistema de reservas en vivo).

Estos son cambios de diseño y programación. Por favor, **contacta a tu desarrollador** proporcionando un resumen claro de lo que necesitas para que pueda presupuestarlo e implementarlo correctamente en el código.
