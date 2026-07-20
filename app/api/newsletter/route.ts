import { NextResponse } from 'next/server';

interface NewsletterRequestBody {
  email?: string;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as NewsletterRequestBody;
    const { email } = body;

    if (!email || !validateEmail(email)) {
      return NextResponse.json(
        { success: false, message: 'Ingresa un email válido.' },
        { status: 400 }
      );
    }

    // TODO: Integrar con servicio de newsletter (Mailchimp, ConvertKit, etc.)
    // Por ahora, solo logueamos la suscripción.
    console.log('New newsletter subscription:', email.trim());

    return NextResponse.json({
      success: true,
      message: '¡Suscripción exitosa!',
    });
  } catch (error) {
    console.error('Error processing newsletter subscription:', error);
    return NextResponse.json(
      { success: false, message: 'Error al procesar la suscripción.' },
      { status: 500 }
    );
  }
}
