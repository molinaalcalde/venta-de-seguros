import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { notifyNewLead, sendAutoReply } from '@/lib/notify';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      nombre, email, telefono,
      tipo_seguro, nivel_proteccion,
      zip_code, estado_us, ciudad,
      timeline, tiene_seguro, lead_score,
      detalles,
      tcpa_consent, consent_timestamp, tcpa_text,
    } = body;

    if (!nombre || typeof nombre !== 'string' || nombre.trim().length === 0) {
      return NextResponse.json({ error: 'El nombre es requerido.' }, { status: 400 });
    }
    const isWhatsAppLead = body.canal === 'WhatsApp';
    if (!isWhatsAppLead && (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))) {
      return NextResponse.json({ error: 'Por favor ingresa un correo electrónico válido.' }, { status: 400 });
    }

    const { data, error } = await getSupabaseAdmin()
      .from('leads')
      .insert([{
        nombre: nombre.trim(),
        email: email.trim().toLowerCase(),
        telefono: telefono?.trim() || null,
        tipo_seguro: tipo_seguro || null,
        nivel_proteccion: nivel_proteccion || null,
        zip_code: zip_code || null,
        estado_us: estado_us || null,
        ciudad: ciudad || null,
        timeline: timeline || null,
        tiene_seguro: tiene_seguro || null,
        lead_score: typeof lead_score === 'number' ? lead_score : null,
        detalles: detalles || null,
        tcpa_consent: tcpa_consent === true,
        consent_timestamp: consent_timestamp || new Date().toISOString(),
        tcpa_text: tcpa_text || null,
        created_at: new Date().toISOString(),
      }])
      .select()
      .single();

    if (error) {
      console.error('Supabase insert error:', {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });
      return NextResponse.json(
        { error: 'Error al guardar la información. Por favor inténtalo de nuevo.' },
        { status: 500 }
      );
    }

    /* Notificar por email (await para que no se corte en serverless) */
    const det = detalles && typeof detalles === 'object' ? detalles : {};
    const leadInfo = {
      nombre: nombre.trim(),
      email: email?.trim(),
      telefono: telefono?.trim() || null,
      tipo_seguro: tipo_seguro || null,
      canal: body.canal || 'Formulario',
      ciudad: ciudad || null,
      estado_us: estado_us || null,
      lead_score: typeof lead_score === 'number' ? lead_score : null,
      lang: body.lang || 'es',
      mejor_hora: det.mejor_hora || null,
      fuente: det.fuente || null,
      tiene_docs: Array.isArray(det.archivos) && det.archivos.length > 0,
      num_docs: Array.isArray(det.archivos) ? det.archivos.length : 0,
      tiene_datos_extra: !!(det.vin || det.fecha_nacimiento || det.direccion || det.direccion_propiedad || det.direccion_negocio),
    };
    try {
      await Promise.all([
        notifyNewLead(leadInfo),
        sendAutoReply(leadInfo),
      ]);
    } catch (emailErr) {
      console.error('Email notification error:', emailErr);
    }

    return NextResponse.json(
      { success: true, message: 'Cotización recibida exitosamente.', id: data?.id },
      { status: 201 }
    );
  } catch (err) {
    console.error('API route error:', err);
    return NextResponse.json({ error: 'Error interno del servidor.' }, { status: 500 });
  }
}
