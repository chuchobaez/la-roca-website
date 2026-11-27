export default function SartenBienvenida() {
  return (
    <svg className="sarten-bienvenida" viewBox="0 0 112 80" fill="none" aria-hidden="true">
      <g className="sarten-vapor" stroke="#f7d6ae" strokeWidth="1.7" strokeLinecap="round">
        <path d="M32 31c-7-6 6-9 1-15" />
        <path d="M62 30c-5-5 5-8 2-13" />
      </g>
      <g className="sarten-cuerpo" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 49h64l-4 8c-3 6-9 10-16 10H31c-7 0-13-4-16-10z" fill="#503025" />
        <path d="m73 52 24-7c2-.6 4 .5 4 2.5s-1.1 3.1-2.8 3.6L71 58" />
        <path d="M30 60h25" strokeWidth="1.4" opacity=".65" />
      </g>
      <path className="sarten-bocado sarten-bocado-uno" d="m26 46 1-4 6-2 5 2-1 5-7 1z" fill="#e3a46f" />
      <path className="sarten-bocado sarten-bocado-dos" d="m42 47-2-5 5-4 5 4-2 5z" fill="#ed8158" />
      <path className="sarten-bocado sarten-bocado-tres" d="M53 46c0-5 5-8 10-7 0 5-4 9-10 7z" fill="#a5ab73" />
    </svg>
  );
}
