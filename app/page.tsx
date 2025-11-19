import Link from 'next/link';

export default function Page() {
  const cards = [
    { href: '/modulos/introduccion', title: 'Objetivos', desc: 'Componentes, archivos y metas de la pr?ctica.' },
    { href: '/modulos/arranque', title: 'Arranque', desc: 'POST, IOS, startup-config y endurecimiento inicial.' },
    { href: '/modulos/configuracion', title: 'Configuraci?n', desc: 'Modos, interfaces y gesti?n de configs.' },
    { href: '/modulos/rutas-estaticas', title: 'Rutas Est?ticas', desc: 'Default route, est?ticas y verificaci?n.' },
    { href: '/modulos/acls', title: 'ACLs', desc: 'Est?ndar/extendidas, ubicaci?n y ejemplos.' },
    { href: '/practica', title: 'Pr?ctica Guiada', desc: 'Escenario completo de sucursal remota (90 min).' }
  ];

  return (
    <div className="section">
      <div className="hero">
        <h1>Configuraci?n y Aseguramiento de un Router de Sucursal</h1>
        <p>Pr?ctica guiada de 90 minutos: configuraci?n inicial, rutas est?ticas y ACLs para asegurar el acceso en una sucursal remota.</p>
        <div style={{ marginTop: 12 }}>
          <Link className="cta" href="/practica">Comenzar Pr?ctica ?</Link>
        </div>
      </div>

      <div className="grid section">
        {cards.map(card => (
          <Link key={card.href} href={card.href} className="card" style={{ textDecoration: 'none' }}>
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
            <span className="tag">Leer</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
