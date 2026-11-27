import { fechaValida, mostrarFecha } from "../../../lib/visita";

const correoValido = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const noDisponible = () => Response.json({ mensaje: "Por ahora no pudimos enviar tu consulta. Volvé a intentar en unos minutos." }, { status: 503 });

export async function POST(solicitud: Request) {
  if (solicitud.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ mensaje: "Solicitud no permitida." }, { status: 403 });
  }

  let datos: Record<string, unknown>;
  try {
    if (Number(solicitud.headers.get("content-length")) > 8192) throw new Error();
    const texto = await solicitud.text();
    if (texto.length > 8192) throw new Error();
    datos = JSON.parse(texto);
    if (!datos || typeof datos !== "object" || Array.isArray(datos)) throw new Error();
  } catch {
    return Response.json({ mensaje: "El formulario no tiene el formato esperado." }, { status: 400 });
  }

  const campo = (nombre: string) => typeof datos[nombre] === "string" ? datos[nombre].trim() : "";
  if (campo("sitio")) return Response.json({ simulado: true });

  const nombre = campo("nombre");
  const fecha = campo("fecha");
  const correo = campo("correo");
  const mensaje = campo("mensaje");
  if (nombre.length < 2 || nombre.length > 90 || correo.length > 254 || !correoValido.test(correo) ||
      !fechaValida(fecha) || mensaje.length < 10 || mensaje.length > 1200) {
    return Response.json({ mensaje: "Revisá la fecha, el nombre, el correo y el mensaje." }, { status: 400 });
  }

  if (process.env.CONTACT_DELIVERY !== "brevo") return Response.json({ simulado: true });
  const { BREVO_API_KEY, BREVO_SENDER_EMAIL, BREVO_RECIPIENT_EMAIL } = process.env;
  if (!BREVO_API_KEY || !BREVO_SENDER_EMAIL || !BREVO_RECIPIENT_EMAIL) return noDisponible();

  try {
    const respuesta = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "Content-Type": "application/json", "api-key": BREVO_API_KEY },
      body: JSON.stringify({
        sender: { name: "La Roca", email: BREVO_SENDER_EMAIL },
        to: [{ email: BREVO_RECIPIENT_EMAIL }],
        replyTo: { email: correo },
        subject: "Consulta por un evento en La Roca",
        textContent: `Nombre: ${nombre}\nCorreo: ${correo}\nFecha tentativa: ${mostrarFecha(fecha)}\n\n${mensaje}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    return respuesta.ok ? Response.json({ simulado: false }) : noDisponible();
  } catch {
    return noDisponible();
  }
}
