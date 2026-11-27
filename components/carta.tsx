"use client";

import { useState } from "react";

const categorias = [
  { nombre: "Parrilla", platos: ["Tapa cuadril", "Bife de chorizo", "Costilla vacuna", "Provoleta grillada con peperonata"] },
  { nombre: "Entradas", platos: ["Carpaccio de lomito", "Ceviche de surubí", "Romanitas de camarones", "Espárragos al gratín"] },
  { nombre: "Pastas", platos: ["Ravioles de verdura y ricota", "Gnocchi de papa", "Agnolottis de camarón", "Canelones de choclo"] },
  { nombre: "Postres", platos: ["Tiramisú", "Profiteroles", "Brownie en pirámide helada", "Stroisel de manzana"] },
];

export default function Carta() {
  const [activa, seleccionar] = useState(0);
  return (
    <div className="carta-interactiva">
      <div className="categorias" role="group" aria-label="Categorías de la carta">
        {categorias.map(({ nombre }, indice) => (
          <button key={nombre} type="button" aria-controls="platos-carta" aria-pressed={activa === indice} onClick={() => seleccionar(indice)}>
            {nombre}
          </button>
        ))}
      </div>
      <div id="platos-carta" aria-live="polite" aria-atomic="true">
        <ul className="platos" key={activa} aria-label={categorias[activa].nombre}>
          {categorias[activa].platos.map((plato) => <li key={plato}>{plato}</li>)}
        </ul>
      </div>
      <a className="enlace-editorial" href="https://laroca.com.py/menu/">Ver la carta completa</a>
    </div>
  );
}
