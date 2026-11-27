import { MapPin, Phone } from "lucide-react";
import Carta from "../components/carta";
import PanelesScroll from "../components/paneles-scroll";
import Revelado from "../components/revelado";
import VideoPortada from "../components/video-portada";
import FotoEditorial from "../components/foto-editorial";
import FormularioReserva from "../components/formulario-reserva";
import ContactoEventos from "../components/contacto-eventos";
import IconoWhatsApp from "../components/icono-whatsapp";
import MenuLateral from "../components/menu-lateral";
import SartenBienvenida from "../components/sarten-bienvenida";
import { whatsapp } from "../lib/visita";

const reserva = "https://laroca.com.py/reserva/";
const ubicacion = "La Roca Restó & Brasas, Bulnes 780, Asunción, Paraguay";
const mapa = `https://www.google.com/maps/search/?${new URLSearchParams({ api: "1", query: ubicacion })}`;
const mapaIntegrado = `https://maps.google.com/maps?${new URLSearchParams({ q: ubicacion, z: "16", output: "embed" })}`;
const telefono = "tel:+59521600311";

function Marca() {
  return <span className="marca"><span>LA ROCA</span><small>Restó &amp; Brasas</small></span>;
}

export default function Portada() {
  return (
    <>
      <Revelado />
      <PanelesScroll />
      <div className="bienvenida" aria-hidden="true">
        <div className="bienvenida-marca">
          <SartenBienvenida />
          <Marca />
        </div>
      </div>
      <a className="salto" href="#contenido">Ir al contenido</a>
      <header className="cabecera">
        <div className="ancho cabecera-interior">
          <a href="#inicio" aria-label="La Roca, inicio"><Marca /></a>
          <nav className="cabecera-accesos" aria-label="Navegación principal">
            <a href="#carta">Carta</a>
            <a href="#espacios">El lugar</a>
            <a href="#visita">Ubicación</a>
          </nav>
          <div className="cabecera-acciones">
            <a className="boton boton-contorno" href="#reservas">Reservar</a>
            <MenuLateral mapa={mapa} telefono={telefono} />
          </div>
        </div>
      </header>

      <main id="contenido" className="recorrido">
        <div id="inicio" className="ancla-panel" aria-hidden="true" />
        <section className="portada panel-scroll" aria-labelledby="titulo">
          <VideoPortada />
          <div className="ancho portada-interior">
            <div className="portada-texto">
              <h1 id="titulo">La Roca</h1>
              <p className="portada-subtitulo">Restó &amp; Brasas</p>
              <p className="portada-intro">Cocina internacional, brasas y sabores paraguayos en Asunción.</p>
              <div className="acciones">
                <a className="boton boton-claro" href="#carta">Explorá la carta</a>
                <a className="enlace-editorial" href="#reservas">Reservá tu mesa</a>
              </div>
            </div>
            <div className="portada-pie">
              <a href={mapa} target="_blank" rel="noopener noreferrer"><MapPin size={16} aria-hidden="true" /> Bulnes 780, Asunción</a>
              <span>Imágenes ilustrativas</span>
            </div>
          </div>
        </section>

        <div id="carta" className="ancla-panel" aria-hidden="true" />
        <section className="seccion carta panel-scroll" aria-labelledby="carta-titulo">
          <div className="ancho dos-columnas">
            <div className="seccion-texto" data-revelar>
              <h2 id="carta-titulo">La carta</h2>
              <p className="introduccion">De la parrilla a la mesa, con entradas para compartir, pastas y postres.</p>
              <Carta />
            </div>
            <FotoEditorial clase="foto-carta" src="/carta.jpg" alt="Carne a la parrilla en un plato de cerámica" />
          </div>
        </section>

        <div id="espacios" className="ancla-panel" aria-hidden="true" />
        <section className="seccion espacios panel-scroll" aria-labelledby="espacios-titulo">
          <div className="ancho dos-columnas invertidas">
            <div className="seccion-texto" data-revelar>
              <h2 id="espacios-titulo">Del salón al jardín</h2>
              <p className="introduccion">Elegí la carta en el salón o compartí unas picadas en el jardín.</p>
              <dl className="momentos">
                <div><dt>Almuerzo ejecutivo</dt><dd>De lunes a viernes al mediodía.</dd></div>
                <div><dt>Buffet de domingo</dt><dd>Los domingos al mediodía.</dd></div>
              </dl>
              <a className="enlace-editorial" href="https://laroca.com.py/sobre/">Más sobre La Roca</a>
            </div>
            <FotoEditorial clase="foto-jardin" src="/jardin.jpg" alt="Mesa servida en un jardín de restaurante" />
          </div>
        </section>

        <div id="reservas" className="ancla-panel" aria-hidden="true" />
        <section className="reservas panel-scroll" aria-labelledby="reservas-titulo">
          <div className="ancho dos-columnas">
            <div className="seccion-texto" data-revelar>
              <h2 id="reservas-titulo">Una mesa en La Roca</h2>
              <p className="introduccion">Elegí cuándo querés venir. Prepará tu solicitud y enviala por WhatsApp para consultar disponibilidad.</p>
              <a className="enlace-editorial enlace-reserva" href={reserva}>Formulario oficial de reservas</a>
            </div>
            <div className="panel-formulario" data-revelar><FormularioReserva /></div>
          </div>
        </section>

        <div id="eventos" className="ancla-panel" aria-hidden="true" />
        <section className="seccion eventos panel-scroll" aria-labelledby="eventos-titulo">
          <div className="ancho dos-columnas invertidas">
            <div className="seccion-texto" data-revelar>
              <h2 id="eventos-titulo">Eventos en La Roca</h2>
              <p className="introduccion">Elegí una fecha tentativa y mandá tu consulta al equipo de eventos.</p>
              <a className="enlace-editorial enlace-reserva" href="mailto:eventos@laroca.com.py">eventos@laroca.com.py</a>
            </div>
            <div className="panel-formulario" data-revelar><ContactoEventos demo={process.env.CONTACT_DELIVERY !== "brevo"} /></div>
          </div>
        </section>

        <div id="visita" className="ancla-panel" aria-hidden="true" />
        <section className="seccion visita panel-scroll" aria-labelledby="visita-titulo">
          <div className="ancho dos-columnas visita-interior">
            <div className="seccion-texto" data-revelar>
              <h2 id="visita-titulo">Encontranos en Asunción</h2>
              <address>Bulnes 780, entre Lillo y España</address>
              <div className="acciones">
                <a className="boton boton-oscuro" href={mapa} target="_blank" rel="noopener noreferrer"><MapPin size={18} aria-hidden="true" /> Cómo llegar</a>
                <a className="enlace-editorial enlace-telefono" href={telefono}><Phone size={16} aria-hidden="true" /> +595 21 600 311</a>
              </div>
            </div>
            <div className="panel-mapa" data-revelar>
              <iframe title="La Roca en Google Maps" src={mapaIntegrado} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            </div>
          </div>
        </section>
      </main>

      <a className="whatsapp-flotante" href={whatsapp("Hola, quisiera hacer una consulta a La Roca de Asunción.")} target="_blank" rel="noopener noreferrer" aria-label="Abrir WhatsApp de La Roca">
        <IconoWhatsApp size={26} />
      </a>
      <footer className="pie">
        <div className="ancho pie-interior">
          <div>
            <a href="#inicio" aria-label="La Roca, volver al inicio"><Marca /></a>
            <p>Cocina internacional y brasas en Asunción.</p>
          </div>
          <nav aria-label="Explorá La Roca">
            <h2>Explorá</h2>
            <a href="#carta">La carta</a>
            <a href="#espacios">Salón y jardín</a>
            <a href="#reservas">Reservas</a>
            <a href="#eventos">Eventos</a>
          </nav>
          <nav aria-label="Contacto de La Roca">
            <h2>Contacto</h2>
            <a href={telefono}>+595 21 600 311</a>
            <a href="mailto:eventos@laroca.com.py">eventos@laroca.com.py</a>
            <a href="#visita">Bulnes 780, Asunción</a>
          </nav>
        </div>
        <p className="ancho firma">Demo privada de eien innovations tech · Imágenes ilustrativas</p>
      </footer>
    </>
  );
}
