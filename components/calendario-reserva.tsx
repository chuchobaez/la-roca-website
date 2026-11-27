import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const mesEnEspanol = new Intl.DateTimeFormat("es-PY", { month: "long", year: "numeric", timeZone: "UTC" });
const diaEnEspanol = new Intl.DateTimeFormat("es-PY", { dateStyle: "full", timeZone: "UTC" });
const semana = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];

export default function CalendarioReserva({ hoy, fecha, elegir }: {
  hoy: string;
  fecha: string;
  elegir: (fecha: string) => void;
}) {
  const [mes, setMes] = useState(() => new Date(`${(fecha >= hoy ? fecha : hoy).slice(0, 7)}-01T00:00:00Z`));
  const anio = mes.getUTCFullYear();
  const indiceMes = mes.getUTCMonth();
  const espacios = (mes.getUTCDay() + 6) % 7;
  const cantidad = new Date(Date.UTC(anio, indiceMes + 1, 0)).getUTCDate();

  function cambiarMes(direccion: number) {
    setMes(new Date(Date.UTC(anio, indiceMes + direccion, 1)));
  }

  return (
    <div className="calendario-reserva">
      <div className="calendario-mes">
        <button type="button" onClick={() => cambiarMes(-1)} disabled={mes.toISOString().slice(0, 7) <= hoy.slice(0, 7)} aria-label="Mes anterior"><ChevronLeft size={20} aria-hidden="true" /></button>
        <p aria-live="polite">{mesEnEspanol.format(mes)}</p>
        <button type="button" onClick={() => cambiarMes(1)} aria-label="Mes siguiente"><ChevronRight size={20} aria-hidden="true" /></button>
      </div>
      <div className="calendario-dias" role="group" aria-label="Elegí un día">
        {semana.map((dia) => <abbr key={dia} title={dia}>{dia.slice(0, 2)}</abbr>)}
        {Array.from({ length: espacios }, (_, indice) => <span key={`espacio-${indice}`} aria-hidden="true" />)}
        {Array.from({ length: cantidad }, (_, indice) => {
          const numero = indice + 1;
          const dia = new Date(Date.UTC(anio, indiceMes, numero));
          const valor = dia.toISOString().slice(0, 10);
          return (
            <button key={valor} type="button" disabled={valor < hoy}
              aria-label={diaEnEspanol.format(dia)} aria-current={valor === hoy ? "date" : undefined}
              aria-pressed={valor === fecha} onClick={() => elegir(valor)}>
              {numero}
            </button>
          );
        })}
      </div>
    </div>
  );
}
