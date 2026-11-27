"use client";

import { CakeSlice, CookingPot, ExternalLink, Flame, Salad } from "lucide-react";
import { useState } from "react";

const categorias = [
  { nombre: "Parrilla", icono: Flame, platos: ["Tapa cuadril", "Bife de chorizo", "Costilla vacuna", "Provoleta grillada con peperonata"] },
  { nombre: "Entradas", icono: Salad, platos: ["Carpaccio de lomito", "Ceviche de surubí", "Romanitas de camarones", "Espárragos al gratín"] },
  { nombre: "Pastas", icono: CookingPot, platos: ["Ravioles de verdura y ricota", "Gnocchi de papa", "Agnolottis de camarón", "Canelones de choclo"] },
  { nombre: "Postres", icono: CakeSlice, platos: ["Tiramisú", "Profiteroles", "Brownie en pirámide helada", "Stroisel de manzana"] },
];

export default function Carta() {
  const [activa, seleccionar] = useState(0);
  return (
    <div className="carta-interactiva">
      <div className="categorias" role="group" aria-label="Categorías de la carta">
        {categorias.map(({ nombre, icono: Icono }, indice) => (
          <button key={nombre} type="button" aria-controls="platos-carta" aria-pressed={activa === indice} onClick={() => seleccionar(indice)}>
            <Icono size={16} aria-hidden="true" />{nombre}
          </button>
        ))}
      </div>
      <div id="platos-carta" aria-live="polite" aria-atomic="true">
        <ul className="platos" key={activa} aria-label={categorias[activa].nombre}>
          {categorias[activa].platos.map((plato) => <li key={plato}>{plato}</li>)}
        </ul>
      </div>
      <a className="enlace-editorial" href="https://laroca.com.py/menu/"><ExternalLink size={16} aria-hidden="true" />Ver la carta completa</a>
    </div>
  );
}
