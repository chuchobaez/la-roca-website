import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Roca · Restó & Brasas en Asunción",
  description: "Demo privada de un rediseño para La Roca. Explorá la carta, el jardín y las reservas del restaurante.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PY">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
