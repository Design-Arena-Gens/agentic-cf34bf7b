import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Configuraci?n y Aseguramiento de un Router de Sucursal',
  description: 'Pr?ctica guiada de 90 minutos para configurar routers, rutas est?ticas y ACLs.',
  metadataBase: new URL('https://agentic-cf34bf7b.vercel.app')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link className="brand" href="/">Router Sucursal Remota</Link>
            <nav className="nav">
              <Link href="/modulos/introduccion">Objetivos</Link>
              <Link href="/modulos/arranque">Arranque</Link>
              <Link href="/modulos/configuracion">Configuraci?n</Link>
              <Link href="/modulos/rutas-estaticas">Rutas</Link>
              <Link href="/modulos/acls">ACLs</Link>
              <Link className="cta" href="/practica">Pr?ctica</Link>
            </nav>
          </div>
        </header>
        <main className="container main-content">{children}</main>
        <footer className="site-footer">
          <div className="container">
            <p>? {new Date().getFullYear()} Pr?ctica de Redes | Next.js</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
