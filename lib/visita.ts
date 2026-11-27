export const whatsapp = (mensaje: string) =>
  `https://wa.me/595981117188?text=${encodeURIComponent(mensaje)}`;

export function hoyEnAsuncion() {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Asuncion",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const valor = (tipo: string) => partes.find((parte) => parte.type === tipo)?.value ?? "";
  return `${valor("year")}-${valor("month")}-${valor("day")}`;
}

export function fechaValida(fecha: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha) || fecha < hoyEnAsuncion()) return false;
  const dia = new Date(`${fecha}T12:00:00Z`);
  return Number.isFinite(dia.valueOf()) && dia.toISOString().slice(0, 10) === fecha;
}

export function mostrarFecha(fecha: string) {
  return new Intl.DateTimeFormat("es-PY", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${fecha}T12:00:00Z`));
}
