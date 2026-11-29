import React from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

const dishes = [
  {
    number: '01', name: 'La de la casa', description: 'Carne a la parrilla, queso cheddar, cebolla caramelizada y nuestra salsa secreta.', price: '$8.50',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85', tag: 'Favorita'
  },
  {
    number: '02', name: 'Doble fuego', description: 'Doble carne, doble queso, pepinillos y un toque de mostaza ahumada.', price: '$10.00',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=900&q=85', tag: 'Para valientes'
  },
  {
    number: '03', name: 'La huertana', description: 'Portobello dorado, queso suizo, tomate fresco y alioli de hierbas.', price: '$8.00',
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=900&q=85', tag: 'Sin carne'
  },
]

function App() {
  return (
    <>
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Burguermania, inicio"><span className="brand-mark">B</span><span>Burguermania<span className="brand-dot">.</span></span></a>
        <nav aria-label="Navegación principal">
          <a href="#carta">La carta</a><a href="#historia">Mi historia</a><a href="#contacto">Encuéntrame</a>
        </nav>
        <a className="header-cta" href="#carta">Mira la carta <span>↗</span></a>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> HECHAS A MANO, CON MUCHO CORAZÓN</p>
            <h1>Una buena<br />hamburguesa<br /><em>lo cambia todo.</em></h1>
            <p className="hero-intro">Soy chef en camino y creo que las mejores cosas empiezan con buenos ingredientes, fuego lento y ganas de compartir.</p>
            <div className="hero-actions"><a className="button button-dark" href="#carta">Descubre la carta <span>↓</span></a><a className="text-link" href="#historia">Conoce mi historia <span>↗</span></a></div>
            <div className="hero-note"><span className="note-star">✳</span><span>Una cocina pequeña.<br /><strong>Un sueño enorme.</strong></span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo" role="img" aria-label="Hamburguesa artesanal con queso y vegetales" />
            <div className="photo-caption"><span>01 / 03</span><span>EL PRIMER BOCADO</span></div>
            <div className="round-stamp"><span>HECHO CON</span><b>♥</b><span>MUCHO CARIÑO</span></div>
            <span className="hero-scribble">mmm.</span>
          </div>
          <span className="vertical-note">BUEN SABOR, SIN COMPLICACIONES</span>
        </section>

        <section className="menu-section" id="carta">
          <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> LO QUE SALE DE MI COCINA</p><h2>Pocas cosas.<br /><em>Bien hechas.</em></h2></div><p className="section-intro">Cada receta tiene su carácter. Todas tienen algo en común: ingredientes de verdad y mucho cuidado en cada detalle.</p></div>
          <div className="dish-grid">{dishes.map((dish) => <article className="dish-card" key={dish.number}><div className="dish-image" style={{ backgroundImage: `url('${dish.image}')` }}><span className="dish-tag">{dish.tag}</span><span className="dish-number">{dish.number}</span></div><div className="dish-info"><div><h3>{dish.name}</h3><p>{dish.description}</p></div><strong className="price">{dish.price}</strong></div></article>)}</div>
          <p className="menu-footnote">* Precios y recetas de muestra: pronto encontrarás aquí mi carta real.</p>
        </section>

        <section className="story-section" id="historia"><div className="story-sticker">COCINAR<br />TAMBIÉN ES<br /><b>QUERER</b> ✳</div><div className="story-copy"><p className="eyebrow"><span className="eyebrow-line" /> UN POCO SOBRE MÍ</p><h2>El mejor ingrediente<br />es <em>ponerle ganas.</em></h2><p>Estoy a punto de graduarme como chef. Este proyecto nace de algo sencillo: compartir lo que más disfruto hacer. Cada hamburguesa es una oportunidad para aprender, probar algo nuevo y cocinar con intención.</p><a href="#contacto" className="text-link">Hablemos de comida <span>↗</span></a></div></section>

        <section className="contact-section" id="contacto"><p className="eyebrow"><span className="eyebrow-line" /> PRONTO, CERCA DE TI</p><h2>¿Se te antojó<br /><em>una buena burger?</em></h2><p>Estoy preparando algo rico. Sígueme para enterarte de la primera fecha y el menú.</p><a className="button button-light" href="mailto:hola@Burguermania.example">Escríbeme <span>↗</span></a><span className="contact-spark">✳</span></section>
      </main>
      <footer><a className="brand footer-brand" href="#inicio"><span className="brand-mark">B</span><span>Burguermania<span className="brand-dot">.</span></span></a><span>Hecho con cariño y un poco de fuego.</span><span>© 2026 Burguermania</span></footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
