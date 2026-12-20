// Edge Function: envía un correo de aviso cuando entra una solicitud de taller.
// Secrets necesarios en Supabase (Project Settings > Edge Functions > Secrets):
//   RESEND_API_KEY  – clave de Resend con permiso de envío (nunca va en el repositorio)
//   AVISO_EMAIL     – correo que recibe los avisos
//   AVISO_SECRET    – texto largo y aleatorio; el disparador SQL lo envía en el header x-aviso-secret
// Desplegar con "Verify JWT" desactivado, porque el disparador llama sin JWT.

const esc = (v: unknown) =>
  String(v ?? "-")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

Deno.serve(async (req) => {
  if (req.headers.get("x-aviso-secret") !== Deno.env.get("AVISO_SECRET")) {
    return new Response("no autorizado", { status: 401 });
  }

  const { record: r } = await req.json();

  const html = `
    <p><strong>Nueva solicitud de taller</strong></p>
    <ul>
      <li>Taller: ${esc(r.taller)}</li>
      <li>Nombre: ${esc(r.nombre)}</li>
      <li>Organización: ${esc(r.organizacion)}</li>
      <li>Correo: ${esc(r.correo)}</li>
      <li>Teléfono: ${esc(r.telefono)}</li>
      <li>Mensaje: ${esc(r.mensaje)}</li>
    </ul>
    <p>Revísala en la tabla <em>solicitudes</em> de Supabase.</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "KOR <onboarding@resend.dev>",
      to: [Deno.env.get("AVISO_EMAIL")],
      subject: `Nueva solicitud: ${r.taller ?? "taller"}`,
      html,
    }),
  });

  if (!res.ok) return new Response(await res.text(), { status: 500 });
  return new Response("ok", { status: 200 });
});
