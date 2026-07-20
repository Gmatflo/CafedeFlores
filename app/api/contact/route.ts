import { NextResponse } from 'next/server';
import { Resend } from 'resend';

interface ContactRequestBody {
  name?: string;
  email?: string;
  message?: string;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('RESEND_API_KEY is not configured');
      return NextResponse.json(
        { success: false, message: 'El servicio de correo no está configurado de forma correcta.' },
        { status: 500 }
      );
    }
    const resend = new Resend(apiKey);

    const body = (await request.json()) as ContactRequestBody;
    const { name, email, message } = body;

    // Server-side validation
    if (!name || !name.trim()) {
      return NextResponse.json(
        { success: false, message: 'El nombre es obligatorio.' },
        { status: 400 }
      );
    }

    if (!email || !validateEmail(email)) {
      return NextResponse.json(
        { success: false, message: 'Ingresa un email válido.' },
        { status: 400 }
      );
    }

    if (!message || message.trim().length < 10) {
      return NextResponse.json(
        { success: false, message: 'El mensaje debe tener al menos 10 caracteres.' },
        { status: 400 }
      );
    }

    // Send email via Resend
    const toEmail = process.env.CONTACT_EMAIL ?? 'hola@cafeaurora.mx';

    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? 'Café Aurora <onboarding@resend.dev>',
      to: [toEmail],
      subject: `Nuevo mensaje de contacto — ${name.trim()}`,
      replyTo: email.trim(),
      text: `
Nombre: ${name.trim()}
Email: ${email.trim()}

Mensaje:
${message.trim()}
      `.trim(),
    });

    return NextResponse.json({
      success: true,
      message: '¡Mensaje enviado exitosamente!',
    });
  } catch (error) {
    console.error('Error sending contact email:', error);
    return NextResponse.json(
      { success: false, message: 'Error al enviar el mensaje. Intenta de nuevo.' },
      { status: 500 }
    );
  }
}
