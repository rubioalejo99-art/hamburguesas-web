import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

const dishes = [
  { number: '01', name: 'La de la casa', description: 'Carne a la parrilla, queso cheddar, cebolla caramelizada y nuestra salsa secreta.', price: '$8.50', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85', tag: 'Favorita' },
  { number: '02', name: 'Doble fuego', description: 'Doble carne, doble queso, pepinillos y un toque de mostaza ahumada.', price: '$10.00', image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=900&q=85', tag: 'Para valientes' },
  { number: '03', name: 'La huertana', description: 'Portobello dorado, queso suizo, tomate fresco y alioli de hierbas.', price: '$8.00', image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=900&q=85', tag: 'Sin carne' },
]

function Header({ currentPath, onNavigate }) {
  const openPage = (event, path) => { event.preventDefault(); onNavigate(path) }
  return <header className="topbar">
    <a className="brand" href="/" onClick={(event) => openPage(event, '/')} aria-label="Burguermania, inicio"><span className="brand-mark">B</span><span>Burguermania<span className="brand-dot">.</span></span></a>
    <nav aria-label="Navegación principal">
      <a className={currentPath === '/menu' ? 'active' : ''} href="/menu" onClick={(event) => openPage(event, '/menu')}>Nuestro menú</a>
      <a className={currentPath === '/local' ? 'active' : ''} href="/local" onClick={(event) => openPage(event, '/local')}>Nuestro local</a>
      <a className={currentPath === '/contactos' ? 'active' : ''} href="/contactos" onClick={(event) => openPage(event, '/contactos')}>Contactos</a>
    </nav>
  </header>
}

function Footer({ onNavigate }) {
  return <footer><a className="brand footer-brand" href="/" onClick={(event) => { event.preventDefault(); onNavigate('/') }}><span className="brand-mark">B</span><span>Burguermania<span className="brand-dot">.</span></span></a><span>© 2026 Burguermania</span></footer>
}

function HomePage({ onNavigate }) {
  return <main>
    <section className="hero" id="inicio">
      <div className="hero-copy">
        <p className="eyebrow hero-byline"><span className="eyebrow-line" /> -By Fufastic</p>
        <h1>Una buena<br />hamburguesa<br /><em>lo cambia todo.</em></h1>
        <p className="hero-intro">Queremos llenarte la barriga con hamburguesas generosas, buen sabor y esa primera mordida que siempre se antoja.</p>
        <div className="hero-actions"><a className="button button-dark" href="/menu" onClick={(event) => { event.preventDefault(); onNavigate('/menu') }}>Nuestro menú <span>→</span></a></div>
      </div>
      <div className="hero-visual"><div className="hero-photo" role="img" aria-label="Hamburguesa artesanal con queso y vegetales" /></div>
      <span className="vertical-note">BUEN SABOR, SIN COMPLICACIONES</span>
    </section>
    <section className="promo-section"><p className="eyebrow"><span className="eyebrow-line" /> BUEN SABOR, SIN COMPLICACIONES</p><h2>¿Se te antojó<br /><em>una buena burger?</em></h2><p>Hamburguesas generosas, preparadas para disfrutar hasta el último bocado.</p></section>
  </main>
}

function MenuPage() {
  return <main className="inner-page"><section className="menu-section">
    <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> LO QUE SALE DE MI COCINA</p><h1 className="page-title">Nuestro<br /><em>menú.</em></h1></div><p className="section-intro">Se busca mantener ingredientes de calidad y una buena técnica, cuidando cada detalle.</p></div>
    <div className="dish-grid">{dishes.map((dish) => <article className="dish-card" key={dish.number}><div className="dish-image" style={{ backgroundImage: `url('${dish.image}')` }}><span className="dish-tag">{dish.tag}</span><span className="dish-number">{dish.number}</span></div><div className="dish-info"><div><h3>{dish.name}</h3><p>{dish.description}</p></div><strong className="price">{dish.price}</strong></div></article>)}</div>
    <p className="menu-footnote">* Precios y recetas de muestra: pronto encontrarás aquí mi carta real.</p>
  </section></main>
}

function InfoPage({ type }) {
  const isLocal = type === 'local'
  return <main className="inner-page"><section className="info-page">
    <p className="eyebrow"><span className="eyebrow-line" /> BURGUERMANIA</p>
    <h1 className="page-title">{isLocal ? <>Nuestro<br /><em>local.</em></> : <>Estamos para<br /><em>escucharte.</em></>}</h1>
    <div className="info-card"><span className="info-icon" aria-hidden="true">{isLocal ? '⌂' : '✉'}</span><div><h2>{isLocal ? 'Próximamente' : 'Muy pronto'}</h2><p>{isLocal ? 'Pronto compartiremos la ubicación y los horarios de nuestro local. Estamos preparando un espacio para que disfrutes cada hamburguesa recién hecha.' : 'Pronto compartiremos nuestros canales de atención para que puedas hacer consultas y ponerte en contacto con nosotros.'}</p></div></div>
    <a className="text-link back-link" href="/">Volver al inicio <span>←</span></a>
  </section></main>
}

function App() {
  const normalizePath = () => window.location.pathname.replace(/\/$/, '') || '/'
  const [path, setPath] = useState(normalizePath)
  const navigate = (nextPath) => {
    if (nextPath !== path) window.history.pushState({}, '', nextPath)
    setPath(nextPath)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  useEffect(() => {
    const syncPath = () => setPath(normalizePath())
    window.addEventListener('popstate', syncPath)
    return () => window.removeEventListener('popstate', syncPath)
  }, [])
  let page = <HomePage onNavigate={navigate} />
  if (path === '/menu') page = <MenuPage />
  if (path === '/local') page = <InfoPage type="local" />
  if (path === '/contactos') page = <InfoPage type="contactos" />
  return <><Header currentPath={path} onNavigate={navigate} />{page}<Footer onNavigate={navigate} /></>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
