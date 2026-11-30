import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import classicBurger from './assets/burger-clasica.webp'
import baconJamBurger from './assets/burger-mermelada.webp'
import chickenBurger from './assets/burger-pollo.webp'
import chicagoBurger from './assets/burger-chicago.webp'

const dishes = [
  { number: '01', name: 'Clásica', description: 'Carne a la parrilla, queso, lechuga, tomate, pepinillos y salsa.', price: 6.50, image: classicBurger, tag: 'La de siempre' },
  { number: '02', name: 'Mermelada de tocino', description: 'Carne a la parrilla, queso cheddar y mermelada de tocino.', price: 8.25, image: baconJamBurger, tag: 'Especial' },
  { number: '03', name: 'Pollo', description: 'Pollo crocante, salsa cremosa, lechuga, tomate y pepinillos.', price: 7.50, image: chickenBurger, tag: 'Crocante' },
  { number: '04', name: 'Estilo Chicago con huevo', description: 'Doble carne, queso cheddar, tocino y huevo frito.', price: 9.00, image: chicagoBurger, tag: 'Favorita' },
]
const burgerToppings = [
  { id: 'egg', name: 'Huevo frito', price: 0.25 },
  { id: 'pickles', name: 'Pepinillos extra', price: 0.25 },
  { id: 'vegetables', name: 'Vegetales extra', price: 0.35 },
  { id: 'cheese', name: 'Queso cheddar extra', price: 0.50 },
  { id: 'bacon', name: 'Tocino extra', price: 0.75 },
]
const fries = [
  { number: '05', name: 'Papas artesanales a las hierbas', description: 'Papas doradas con romero, tomillo y una pizca de sal.', price: 3.50, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85', tag: 'Artesanales', toppings: [{ id: 'herbDip', name: 'Salsa de la casa', price: 0.35 }, { id: 'cheese', name: 'Queso cheddar', price: 0.75 }, { id: 'bacon', name: 'Tocino crocante', price: 1.00 }] },
  { number: '06', name: 'Papas con queso y tocino', description: 'Papas artesanales cubiertas con queso cheddar y tocino crocante.', price: 5.25, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85', tag: 'Favoritas', toppings: [{ id: 'cheese', name: 'Queso cheddar extra', price: 0.75 }, { id: 'bacon', name: 'Tocino extra', price: 1.00 }, { id: 'herbDip', name: 'Salsa de la casa', price: 0.35 }] },
]
const allProducts = [...dishes, ...fries].map((product) => ({ ...product, toppings: product.toppings || burgerToppings }))
const localAddress = 'Av. Mariana de Jesús y Grecia, Quito, Ecuador'
const localMapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(localAddress)}&output=embed`
const localMapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(localAddress)}`

function Header({ currentPath, onNavigate }) {
  const openPage = (event, path) => { event.preventDefault(); onNavigate(path) }
  return <header className="topbar">
    <a className="brand" href="/" onClick={(event) => openPage(event, '/')} aria-label="Burguermania, inicio"><span>Burguermania</span></a>
    <nav aria-label="Navegación principal">
      <a className={currentPath === '/menu' ? 'active' : ''} href="/menu" onClick={(event) => openPage(event, '/menu')}>Nuestro menú</a>
      <a className={currentPath === '/local' ? 'active' : ''} href="/local" onClick={(event) => openPage(event, '/local')}>Nuestro local</a>
      <a className={currentPath === '/contactos' ? 'active' : ''} href="/contactos" onClick={(event) => openPage(event, '/contactos')}>Contactos</a>
    </nav>
  </header>
}

function Footer({ onNavigate }) {
  return <footer><a className="brand footer-brand" href="/" onClick={(event) => { event.preventDefault(); onNavigate('/') }}><span>Burguermania</span></a><span>© 2026 Burguermania</span></footer>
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
    </section>
    <section className="promo-section"><h2>¿Se te antojó<br /><em>una buena burger?</em></h2><p>Hamburguesas generosas, preparadas para disfrutar hasta el último bocado.</p></section>
  </main>
}

function MenuPage() {
  const [quantities, setQuantities] = useState({})
  const [selectedToppings, setSelectedToppings] = useState({})
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [deliveryMethod, setDeliveryMethod] = useState('pickup')
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [confirmation, setConfirmation] = useState(null)
  const updateQuantity = (dishNumber, amount) => setQuantities((current) => ({
    ...current,
    [dishNumber]: Math.max(0, (current[dishNumber] || 0) + amount),
  }))
  const toggleTopping = (productNumber, toppingId) => setSelectedToppings((current) => ({
    ...current,
    [productNumber]: { ...current[productNumber], [toppingId]: !current[productNumber]?.[toppingId] },
  }))
  const getProductToppings = (product) => product.toppings.filter((topping) => selectedToppings[product.number]?.[topping.id])
  const getUnitPrice = (product) => product.price + getProductToppings(product).reduce((sum, topping) => sum + topping.price, 0)
  const totalItems = Object.values(quantities).reduce((sum, quantity) => sum + quantity, 0)
  const formatPrice = (price) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)
  const selectedItems = allProducts.filter((product) => quantities[product.number] > 0)
  const totalPrice = selectedItems.reduce((sum, product) => sum + getUnitPrice(product) * quantities[product.number], 0)
  const submitOrder = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const orderId = `BUR-${Date.now().toString().slice(-6)}`
    setConfirmation({
      id: orderId,
      name: form.get('customerName'),
      phone: form.get('phone'),
      address: deliveryMethod === 'delivery' ? form.get('address') : 'Retiro en el local',
      delivery: deliveryMethod === 'delivery' ? 'A domicilio' : 'Retiro en el local',
      payment: paymentMethod === 'cash' ? 'Efectivo' : 'Transferencia por coordinar',
      items: selectedItems.map((product) => ({ name: product.name, quantity: quantities[product.number], price: getUnitPrice(product), toppings: getProductToppings(product).map((topping) => topping.name) })),
      total: totalPrice,
    })
    setCheckoutOpen(false)
    setQuantities({})
    setSelectedToppings({})
  }
  const renderProductGrid = (products) => <div className="dish-grid">{products.map((product) => {
    const quantity = quantities[product.number] || 0
    const productToppings = getProductToppings(product)
    return <article className="dish-card" key={product.number}>
      <div className="dish-image" style={{ backgroundImage: `url('${product.image}')` }}><span className="dish-tag">{product.tag}</span><span className="dish-number">{product.number}</span></div>
      <div className="dish-info">
        <div className="dish-details"><div><h3>{product.name}</h3><p>{product.description}</p></div><strong className="price">{formatPrice(getUnitPrice(product))}</strong></div>
        <fieldset className="product-toppings"><legend>Personaliza con extras</legend>{product.toppings.map((topping) => <label key={topping.id}><input type="checkbox" checked={Boolean(selectedToppings[product.number]?.[topping.id])} onChange={() => toggleTopping(product.number, topping.id)} /><span>{topping.name}</span><strong>+{formatPrice(topping.price)}</strong></label>)}</fieldset>
        <div className="product-order"><span>Cantidad</span><div className="quantity-stepper"><button type="button" onClick={() => updateQuantity(product.number, -1)} disabled={quantity === 0} aria-label={`Quitar una ${product.name}`}>−</button><output aria-live="polite">{quantity}</output><button type="button" onClick={() => updateQuantity(product.number, 1)} aria-label={`Agregar una ${product.name}`}>+</button></div></div>
      </div>
    </article>
  })}</div>

  return <main className="inner-page"><section className="menu-section">
    <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> LO QUE SALE DE MI COCINA</p><h1 className="page-title">Nuestro<br /><em>menú.</em></h1></div><p className="section-intro">Se busca mantener ingredientes de calidad y una buena técnica, cuidando cada detalle.</p></div>
    <div className="order-summary" aria-live="polite"><div className="summary-count"><span>Tu pedido</span><strong>{totalItems} {totalItems === 1 ? 'producto' : 'productos'}</strong></div><div className="summary-total"><span>Subtotal</span><strong>{formatPrice(totalPrice)}</strong></div><button className="checkout-button" type="button" disabled={totalItems === 0} onClick={() => setCheckoutOpen(true)}>Continuar pedido <span>→</span></button></div>
    <h2 className="menu-category-title">Hamburguesas</h2>
    {renderProductGrid(dishes)}
    <div className="fries-heading"><span className="eyebrow-line" /><h2 className="menu-category-title">Papas artesanales</h2><span className="eyebrow-line" /></div>
    {renderProductGrid(fries)}
    <p className="menu-footnote">Precios sugeridos en dólares; puedes ajustarlos según tus costos.</p>
    {checkoutOpen && <div className="checkout-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCheckoutOpen(false) }}>
      <section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
        <header className="checkout-header"><div><p className="eyebrow"><span className="eyebrow-line" /> CASI LISTO</p><h2 id="checkout-title">Completa tu pedido</h2></div><button className="modal-close" type="button" onClick={() => setCheckoutOpen(false)} aria-label="Cerrar">×</button></header>
        <form onSubmit={submitOrder}>
          <div className="checkout-layout">
            <div className="checkout-fields">
              <label>Tu nombre<input name="customerName" autoComplete="name" placeholder="Nombre y apellido" required /></label>
              <label>Teléfono<input name="phone" type="tel" autoComplete="tel" placeholder="Tu número de contacto" required /></label>
              <fieldset className="choice-group"><legend>¿Cómo lo recibes?</legend>
                <label className="choice-option"><input type="radio" name="delivery" checked={deliveryMethod === 'pickup'} onChange={() => setDeliveryMethod('pickup')} /><span>Retiro en el local</span></label>
                <label className="choice-option"><input type="radio" name="delivery" checked={deliveryMethod === 'delivery'} onChange={() => setDeliveryMethod('delivery')} /><span>Entrega a domicilio</span></label>
              </fieldset>
              {deliveryMethod === 'delivery' && <label>Dirección de entrega<textarea name="address" autoComplete="street-address" placeholder="Calle, número y sector" required rows="2" /></label>}
              <label>Forma de pago<select value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value)}><option value="cash">Efectivo</option><option value="transfer">Transferencia por coordinar</option></select></label>
              <label>Nota para el pedido <textarea name="notes" placeholder="Indicaciones o preferencias (opcional)" rows="2" /></label>
            </div>
            <aside className="checkout-receipt"><h3>Resumen</h3><ul>{selectedItems.map((product) => <li key={product.number}><span>{quantities[product.number]} × {product.name}{getProductToppings(product).length > 0 && <small className="receipt-extras">Extras: {getProductToppings(product).map((topping) => topping.name).join(', ')}</small>}</span><strong>{formatPrice(getUnitPrice(product) * quantities[product.number])}</strong></li>)}</ul><div className="receipt-total"><span>Subtotal</span><strong>{formatPrice(totalPrice)}</strong></div><p>El costo de envío, si aplica, se coordina al confirmar.</p></aside>
          </div>
          <button className="checkout-submit" type="submit">Revisar y confirmar pedido <span>→</span></button>
          <p className="checkout-note">El pedido se prepara como resumen en esta página; todavía no se envía al restaurante ni se procesa el pago.</p>
        </form>
      </section>
    </div>}
    {confirmation && <div className="checkout-overlay"><section className="confirmation-modal" role="dialog" aria-modal="true" aria-labelledby="confirmation-title">
      <span className="confirmation-check">✓</span><p className="eyebrow">RESUMEN GENERADO · {confirmation.id}</p><h2 id="confirmation-title">¡Gracias, {confirmation.name}!</h2><p className="confirmation-lead">Tu pedido quedó listo para coordinar.</p>
      <div className="confirmation-details"><p><strong>Entrega:</strong> {confirmation.delivery}{confirmation.delivery === 'A domicilio' ? ` · ${confirmation.address}` : ''}</p><p><strong>Contacto:</strong> {confirmation.phone}</p><p><strong>Pago:</strong> {confirmation.payment}</p>{confirmation.items.map((item) => <p key={item.name}><span>{item.quantity} × {item.name}{item.toppings.length > 0 && <small className="receipt-extras">Extras: {item.toppings.join(', ')}</small>}</span><strong>{formatPrice(item.quantity * item.price)}</strong></p>)}<p className="confirmation-total"><strong>Subtotal</strong><strong>{formatPrice(confirmation.total)}</strong></p></div>
      <p className="checkout-note">Este resumen es una demostración local: el pedido no se ha enviado ni cobrado.</p><button className="checkout-submit" type="button" onClick={() => setConfirmation(null)}>Volver al menú</button>
    </section></div>}
  </section></main>
}

function InfoPage({ type, onNavigate }) {
  const isLocal = type === 'local'
  const [messageSubmitted, setMessageSubmitted] = useState(false)
  const submitMessage = (event) => {
    event.preventDefault()
    event.currentTarget.reset()
    setMessageSubmitted(true)
  }
  return <main className="inner-page"><section className="info-page">
    <p className="eyebrow"><span className="eyebrow-line" /> BURGUERMANIA</p>
    <h1 className="page-title">{isLocal ? <>Nuestro<br /><em>local.</em></> : <>Estamos para<br /><em>escucharte.</em></>}</h1>
    {isLocal ? <div className="local-location">
      <div className="location-card"><p className="eyebrow"><span className="eyebrow-line" /> UBICACIÓN DE REFERENCIA</p><h2>Visítanos en Quito</h2><p className="location-address">Av. Mariana de Jesús y Grecia<br />Quito, Ecuador</p><p className="location-note">El mapa señala la intersección que nos compartiste como referencia.</p><div className="hours-block"><h3>Horario de atención</h3><div><span>Lunes a viernes</span><strong>12:00–19:00</strong></div><div><span>Fines de semana y feriados</span><strong>12:00–15:00</strong></div></div><a className="maps-link" href={localMapLink} target="_blank" rel="noreferrer">Abrir en Google Maps <span>↗</span></a></div>
      <div className="map-frame"><iframe title="Mapa de la av. Mariana de Jesús y Grecia, Quito" src={localMapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
    </div> : <div className="contact-layout">
      <section className="contact-form-card"><p className="eyebrow"><span className="eyebrow-line" /> ESCRÍBENOS</p><h2>Cuéntanos, ¿en qué te ayudamos?</h2><p className="contact-intro">Déjanos tu correo y tu mensaje. Te responderemos pronto.</p>
        <form className="contact-form" onSubmit={submitMessage} onChange={() => setMessageSubmitted(false)}>
          <label>Tu Gmail<input name="email" type="email" autoComplete="email" placeholder="tunombre@gmail.com" required /></label>
          <label>Tu mensaje<textarea name="message" placeholder="Escribe aquí tu consulta..." rows="5" minLength="5" required /></label>
          <button className="checkout-submit" type="submit">Enviar mensaje <span>→</span></button>
          {messageSubmitted && <p className="contact-success" role="status"><span>✓</span> ¡Gracias por escribirnos! Te responderemos pronto.</p>}
        </form>
        <p className="contact-form-note">Por ahora, el formulario muestra la confirmación aquí mismo; el envío de correos se habilitará más adelante.</p>
      </section>
      <aside className="contact-social-card"><p className="eyebrow"><span className="eyebrow-line" /> TAMBIÉN EN REDES</p><h2>Conectemos</h2><p className="contact-intro">Nuestros perfiles oficiales estarán disponibles pronto. Mientras tanto, aquí tienes los accesos a cada plataforma.</p>
        <div className="social-links">
          <a href="https://www.whatsapp.com/" target="_blank" rel="noreferrer" aria-label="Abrir WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.8Z"/><path d="M8.6 8.1c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .6l-.5.6c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .4-.2 1.2-.8 1.6-.5.4-1.1.6-1.7.5-1-.1-2.2-.6-3.7-1.9-1.6-1.4-2.6-3.1-2.8-4.1-.2-.9.1-1.6.5-1.9Z"/></svg></a>
          <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Abrir Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-8h2.7l.4-3.1H14V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.5v1.8H7.5V13h2.9v8H14Z"/></svg></a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Abrir Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.3" y="3.3" width="17.4" height="17.4" rx="5"/><circle cx="12" cy="12" r="4"/><circle className="social-dot" cx="17.8" cy="6.7" r=".8"/></svg></a>
          <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" aria-label="Abrir TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11.2a4.2 4.2 0 1 1-3.2-4.1v3.3a1.1 1.1 0 1 0-.8-1v5.2a4.2 4.2 0 1 0 7.1-3V9.3c1.2.9 2.6 1.4 4.1 1.4V7.4c-2.4-.1-4.3-2-4.4-4.4H14Z"/></svg></a>
        </div>
        <span className="social-coming-soon">Perfiles oficiales próximamente</span>
      </aside>
    </div>}
    <a className="text-link back-link" href="/" onClick={(event) => { event.preventDefault(); onNavigate('/') }}>Volver al inicio <span>←</span></a>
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
  if (path === '/local') page = <InfoPage type="local" onNavigate={navigate} />
  if (path === '/contactos') page = <InfoPage type="contactos" onNavigate={navigate} />
  return <><Header currentPath={path} onNavigate={navigate} />{page}<Footer onNavigate={navigate} /></>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
