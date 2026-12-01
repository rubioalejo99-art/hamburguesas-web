import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import classicBurger from './assets/burger-clasica.webp'
import baconJamBurger from './assets/burger-mermelada.webp'
import chickenBurger from './assets/burger-pollo.webp'
import chicagoBurger from './assets/burger-chicago.webp'
import { supabase } from './lib/supabase.js'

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
const sides = [
  { number: '07', name: 'Aros de cebolla', description: 'Aros crujientes, dorados al momento y acompañados con salsa de la casa.', price: 3.75, image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=900&q=85', tag: 'Acompañante', toppings: [] },
]
const beverages = [
  { number: '08', name: 'Agua embotellada', description: 'Agua personal para acompañar tu hamburguesa.', price: 1.00, image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=85', tag: 'Bebida', toppings: [] },
  { number: '09', name: 'Cola', description: 'Bebida gaseosa fría, presentación personal.', price: 1.50, image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=900&q=85', tag: 'Bebida', toppings: [] },
  { number: '10', name: 'Cola sin azúcar', description: 'Bebida gaseosa sin azúcar, presentación personal.', price: 1.50, image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=900&q=85', tag: 'Bebida', toppings: [] },
  { number: '11', name: 'Jugo natural de naranja', description: 'Jugo de naranja servido frío, preparación personal.', price: 2.00, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=85', tag: 'Natural', toppings: [] },
]
const burgerProducts = dishes.map((product) => ({ ...product, toppings: burgerToppings }))
const allProducts = [...burgerProducts, ...fries, ...sides, ...beverages]
const recipes = [
  { name: 'Clásica', category: 'HAMBURGUESA', image: classicBurger, ingredients: ['Pan brioche — 1 unidad', 'Carne molida para hamburguesa — 150 g', 'Queso cheddar — 1 lámina (20 g)', 'Lechuga — 1 hoja', 'Tomate — 2 rodajas', 'Pepinillos — 3 rodajas', 'Cebolla — 10 g', 'Salsa de la casa — 20 g', 'Mantequilla — 5 g'], steps: ['Forma y sazona la carne; cocínala a la parrilla hasta que esté bien hecha.', 'Derrite el cheddar sobre la carne al final de la cocción.', 'Tuesta el pan con mantequilla y unta la salsa.', 'Arma con lechuga, tomate, carne, cebolla y pepinillos.'] },
  { name: 'Mermelada de tocino', category: 'HAMBURGUESA', image: baconJamBurger, ingredients: ['Pan brioche — 1 unidad', 'Carne molida para hamburguesa — 150 g', 'Queso cheddar — 1 lámina (20 g)', 'Tocino — 2 tiras (30 g)', 'Mermelada de tocino — 25 g', 'Cebolla — 15 g', 'Mantequilla — 5 g'], steps: ['Dora el tocino y reserva; aprovecha un poco de su grasa para caramelizar la cebolla.', 'Cocina la carne a la parrilla hasta que esté bien hecha y funde encima el cheddar.', 'Tuesta el pan con mantequilla.', 'Unta la mermelada en el pan y arma con la carne, tocino y cebolla.'] },
  { name: 'Pollo crocante', category: 'HAMBURGUESA', image: chickenBurger, ingredients: ['Pan brioche — 1 unidad', 'Pechuga de pollo — 160 g', 'Harina — 25 g', 'Huevo batido — ½ unidad', 'Miga de pan — 35 g', 'Lechuga — 1 hoja', 'Tomate — 2 rodajas', 'Pepinillos — 3 rodajas', 'Salsa cremosa — 25 g', 'Aceite para freír — cantidad necesaria'], steps: ['Corta y sazona la pechuga; pásala por harina, huevo y miga de pan.', 'Fríe hasta que quede dorada y cocina completamente por dentro.', 'Tuesta ligeramente el pan y añade la salsa cremosa.', 'Arma con lechuga, tomate, pollo crocante y pepinillos.'] },
  { name: 'Estilo Chicago con huevo', category: 'HAMBURGUESA', image: chicagoBurger, ingredients: ['Pan brioche — 1 unidad', 'Carne molida — 180 g (2 porciones de 90 g)', 'Queso cheddar — 2 láminas (40 g)', 'Tocino — 2 tiras (30 g)', 'Huevo — 1 unidad', 'Pepinillos — 3 rodajas', 'Salsa de la casa — 15 g', 'Mantequilla — 5 g'], steps: ['Cocina las dos porciones de carne a la parrilla; funde una lámina de cheddar sobre cada una.', 'Dora el tocino y prepara el huevo frito.', 'Tuesta el pan con mantequilla y úntalo con salsa.', 'Apila las carnes con cheddar, tocino y huevo; termina con pepinillos.'] },
  { name: 'Papas artesanales a las hierbas', category: 'PAPAS', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85', ingredients: ['Papa — 250 g', 'Aceite vegetal — 15 ml', 'Romero — 1 g', 'Tomillo — 1 g', 'Sal — 2 g', 'Pimienta — 1 pizca'], steps: ['Lava y corta la papa en bastones; sécalos bien.', 'Mezcla con aceite, romero, tomillo, sal y pimienta.', 'Hornea o fríe hasta que estén dorados y crujientes.', 'Escurre y sirve calientes.'] },
  { name: 'Papas con queso y tocino', category: 'PAPAS', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85', ingredients: ['Papa — 250 g', 'Aceite vegetal — 15 ml', 'Queso cheddar — 45 g', 'Tocino — 35 g', 'Salsa de la casa — 20 g', 'Sal — 2 g'], steps: ['Lava, corta y seca las papas; sazona con sal.', 'Fríe u hornea hasta que estén doradas y crujientes.', 'Dora el tocino y córtalo en trozos pequeños.', 'Cubre las papas calientes con cheddar para que se funda; termina con tocino y salsa.'] },
]
const localAddress = 'Av. Mariana de Jesús y Grecia, Quito, Ecuador'
const localMapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(localAddress)}&output=embed`
const localMapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(localAddress)}`

function Header({ currentPath, onNavigate, user, role, onSignOut }) {
  const openPage = (event, path) => { event.preventDefault(); onNavigate(path) }
  return <header className="topbar">
    <a className="brand" href="/" onClick={(event) => openPage(event, '/')} aria-label="Burguermania, inicio"><span>Burguermania</span></a>
    <nav aria-label="Navegación principal">
      <a className={currentPath === '/local' ? 'active' : ''} href="/local" onClick={(event) => openPage(event, '/local')}>Nuestro local</a>
      <a className={currentPath === '/contactos' ? 'active' : ''} href="/contactos" onClick={(event) => openPage(event, '/contactos')}>Contactos</a>
      {user && role === 'cocinero' && <a className={currentPath === '/portal-trabajo' ? 'active' : ''} href="/portal-trabajo" onClick={(event) => openPage(event, '/portal-trabajo')}>Portal de trabajo</a>}
      {user && role === 'cocinero' && <a className={currentPath === '/pedidos-cocina' ? 'active' : ''} href="/pedidos-cocina" onClick={(event) => openPage(event, '/pedidos-cocina')}>Pedidos</a>}
      {user && role === 'cocinero' && <a className={currentPath === '/recetas' ? 'active' : ''} href="/recetas" onClick={(event) => openPage(event, '/recetas')}>Recetas</a>}
    </nav>
    <div className="topbar-actions">{user ? <button className="header-login" type="button" onClick={onSignOut}>Cerrar sesión</button> : <a className={`header-login ${currentPath === '/ingreso' ? 'active' : ''}`} href="/ingreso" onClick={(event) => openPage(event, '/ingreso')}>Acceso equipo</a>}</div>
  </header>
}

function LoginPage({ onNavigate, onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!supabase) { setError('Falta configurar la conexión con Supabase en el archivo .env.local.'); return }
    setBusy(true)
    const { data, error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    setBusy(false)
    if (authError) { setError('No se pudo iniciar sesión. Revisa el correo y la contraseña.'); return }
    const { data: roleData, error: roleError } = await supabase.from('user_roles').select('role').eq('user_id', data.user.id).maybeSingle()
    if (roleError || !roleData) {
      await supabase.auth.signOut()
      setError('La cuenta no tiene un rol de equipo asignado. Contacta al administrador.')
      return
    }
    if (roleData.role !== 'cocinero') {
      await supabase.auth.signOut()
      setError('Esta cuenta no tiene acceso al portal de cocineros.')
      return
    }
    onLogin(data.user, roleData.role)
    onNavigate('/portal-trabajo')
  }
  return <main className="inner-page"><section className="info-page auth-page">
    <p className="eyebrow"><span className="eyebrow-line" /> ACCESO DEL EQUIPO</p><h1 className="page-title">Bienvenido<br /><em>de vuelta.</em></h1>
    <form className="auth-card" onSubmit={submit}>
      <h2>Inicia sesión</h2><p>Ingresa con la cuenta de equipo que registraste en Supabase.</p>
      <label>Correo electrónico<input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
      <label>Contraseña<input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
      {error && <p className="auth-error" role="alert">{error}</p>}
      <button className="checkout-submit" type="submit" disabled={busy}>{busy ? 'Ingresando…' : 'Iniciar sesión'} <span>→</span></button>
      <p className="auth-footnote">El acceso se valida en Supabase; el portal solo aparece para cuentas con rol de cocinero.</p>
    </form>
    <a className="text-link back-link" href="/" onClick={(event) => { event.preventDefault(); onNavigate('/') }}>Volver al inicio <span>←</span></a>
  </section></main>
}

function InventoryManager({ onSummaryChange }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const lowStockItems = items.filter((item) => Number(item.quantity) <= Number(item.min_quantity))

  const loadItems = async () => {
    if (!supabase) { setError('No se encontró la conexión con Supabase.'); setLoading(false); return }
    setLoading(true)
    const { data, error: loadError } = await supabase.from('inventory_items').select('id,name,quantity,unit,min_quantity,updated_at').order('name')
    if (loadError) {
      setError(['42P01', 'PGRST205'].includes(loadError.code) ? 'Falta crear la tabla de inventario en Supabase. Ejecuta el archivo supabase/inventory.sql.' : 'No se pudo cargar el inventario. Revisa que las políticas de Supabase estén configuradas.')
    } else {
      setError('')
      setItems(data || [])
    }
    setLoading(false)
  }

  useEffect(() => { loadItems() }, [])
  useEffect(() => { onSummaryChange({ total: items.length, low: lowStockItems.length, lowItems: lowStockItems, loading, hasError: Boolean(error) }) }, [items, lowStockItems.length, loading, error, onSummaryChange])

  const addItem = async (event) => {
    event.preventDefault()
    if (!supabase) { setError('No se encontró la conexión con Supabase.'); return }
    const formElement = event.currentTarget
    const form = new FormData(formElement)
    setSaving(true); setError(''); setMessage('')
    const { error: saveError } = await supabase.from('inventory_items').insert({
      name: String(form.get('name')).trim(), quantity: Number(form.get('quantity')),
      unit: String(form.get('unit')).trim(), min_quantity: Number(form.get('min_quantity')),
    })
    setSaving(false)
    if (saveError) { setError(saveError.code === '23505' ? 'Ya existe un insumo con ese nombre.' : 'No se pudo registrar el insumo. Verifica los datos y los permisos.'); return }
    formElement.reset(); setMessage('Insumo agregado al inventario.'); await loadItems()
  }

  const updateItem = async (event, item) => {
    event.preventDefault()
    if (!supabase) { setError('No se encontró la conexión con Supabase.'); return }
    const form = new FormData(event.currentTarget)
    setError(''); setMessage('')
    const { error: updateError } = await supabase.from('inventory_items').update({
      quantity: Number(form.get('quantity')), min_quantity: Number(form.get('min_quantity')), updated_at: new Date().toISOString(),
    }).eq('id', item.id)
    if (updateError) { setError('No se pudo actualizar el insumo. Revisa los permisos de Supabase.'); return }
    setMessage(`Stock de ${item.name} actualizado.`); await loadItems()
  }

  const deleteItem = async (item) => {
    if (!window.confirm(`¿Eliminar ${item.name} del inventario?`)) return
    if (!supabase) { setError('No se encontró la conexión con Supabase.'); return }
    setError(''); setMessage('')
    const { error: deleteError } = await supabase.from('inventory_items').delete().eq('id', item.id)
    if (deleteError) { setError('No se pudo eliminar el insumo. Revisa los permisos de Supabase.'); return }
    setMessage(`${item.name} fue eliminado del inventario.`); await loadItems()
  }

  return <div className="inventory-manager">
    <div className="inventory-toolbar"><span>Stock y límites de reposición</span><button type="button" onClick={loadItems} disabled={loading}>↻ Actualizar</button></div>
    <form className="inventory-add-form" onSubmit={addItem}>
      <p className="inventory-form-title">Registrar un ingrediente</p>
      <div className="inventory-add-fields">
        <label>Ingrediente<input name="name" placeholder="Ej. Carne molida" maxLength="80" required /></label>
        <label>Stock actual<input name="quantity" type="number" min="0" step="0.001" placeholder="0" required /></label>
        <label>Unidad<input name="unit" placeholder="kg, g, L, unidades" maxLength="20" required /></label>
        <label>Mínimo establecido<input name="min_quantity" type="number" min="0" step="0.001" placeholder="0" required /></label>
        <button className="inventory-add-button" type="submit" disabled={saving}>{saving ? 'Guardando…' : '＋ Agregar insumo'}</button>
      </div>
    </form>
    {error && <p className="inventory-feedback inventory-error" role="alert">{error}</p>}
    {message && <p className="inventory-feedback inventory-success" role="status">✓ {message}</p>}
    {loading ? <p className="inventory-empty">Cargando inventario…</p> : !error && items.length === 0 ? <div className="inventory-empty">Aún no hay ingredientes registrados. Agrega el primero en el formulario.</div> : <div className="inventory-list">
      {items.map((item) => {
        const isLow = Number(item.quantity) <= Number(item.min_quantity)
        return <article className={`inventory-row ${isLow ? 'is-low' : ''}`} key={`${item.id}-${item.updated_at}`}>
          <div className="inventory-item-name"><strong>{item.name}</strong><span>{isLow ? 'Necesita reposición' : 'Stock suficiente'}</span></div>
          <form className="inventory-update-form" onSubmit={(event) => updateItem(event, item)}>
            <label>Disponible<input name="quantity" type="number" min="0" step="0.001" defaultValue={item.quantity} required /><span>{item.unit}</span></label>
            <label>Mínimo<input name="min_quantity" type="number" min="0" step="0.001" defaultValue={item.min_quantity} required /><span>{item.unit}</span></label>
            <button type="submit" className="inventory-save-button">Guardar</button>
          </form>
          <button type="button" className="inventory-delete-button" onClick={() => deleteItem(item)} aria-label={`Eliminar ${item.name}`}>Eliminar</button>
        </article>
      })}
    </div>}
  </div>
}

function SupplierManager() {
  const [suppliers, setSuppliers] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const loadSuppliers = async () => {
    if (!supabase) { setError('No se encontró la conexión con Supabase.'); setLoading(false); return }
    setLoading(true)
    const { data, error: loadError } = await supabase.from('suppliers').select('id,name,phone,updated_at').order('name')
    if (loadError) {
      setError(['42P01', 'PGRST205'].includes(loadError.code) ? 'Falta crear la tabla de proveedores en Supabase. Ejecuta supabase/suppliers.sql.' : 'No se pudieron cargar los proveedores. Revisa las políticas de Supabase.')
    } else { setSuppliers(data || []); setError('') }
    setLoading(false)
  }

  useEffect(() => { loadSuppliers() }, [])

  const addSupplier = async (event) => {
    event.preventDefault()
    if (!supabase) { setError('No se encontró la conexión con Supabase.'); return }
    const formElement = event.currentTarget
    const form = new FormData(formElement)
    setSaving(true); setError(''); setMessage('')
    const { error: saveError } = await supabase.from('suppliers').insert({ name: String(form.get('name')).trim(), phone: String(form.get('phone')).trim() })
    setSaving(false)
    if (saveError) { setError(saveError.code === '23505' ? 'Ya existe un proveedor con ese nombre.' : 'No se pudo agregar el proveedor. Verifica los datos y permisos.'); return }
    formElement.reset(); setMessage('Proveedor agregado.'); await loadSuppliers()
  }

  const updateSupplier = async (event, supplier) => {
    event.preventDefault()
    if (!supabase) { setError('No se encontró la conexión con Supabase.'); return }
    const form = new FormData(event.currentTarget)
    setError(''); setMessage('')
    const { error: updateError } = await supabase.from('suppliers').update({ name: String(form.get('name')).trim(), phone: String(form.get('phone')).trim(), updated_at: new Date().toISOString() }).eq('id', supplier.id)
    if (updateError) { setError(updateError.code === '23505' ? 'Ya existe otro proveedor con ese nombre.' : 'No se pudo guardar el proveedor. Revisa los permisos de Supabase.'); return }
    setMessage(`Datos de ${supplier.name} actualizados.`); await loadSuppliers()
  }

  return <div className="supplier-manager">
    <form className="supplier-add-form" onSubmit={addSupplier}>
      <p className="inventory-form-title">Agregar proveedor</p>
      <div className="supplier-add-fields">
        <label>Nombre del proveedor<input name="name" placeholder="Ej. Distribuidora Central" maxLength="100" required /></label>
        <label>Teléfono de contacto<input name="phone" type="tel" placeholder="Ej. 099 123 4567" maxLength="30" required /></label>
        <button className="inventory-add-button" type="submit" disabled={saving}>{saving ? 'Guardando…' : '＋ Agregar proveedor'}</button>
      </div>
    </form>
    {error && <p className="inventory-feedback inventory-error" role="alert">{error}</p>}
    {message && <p className="inventory-feedback inventory-success" role="status">✓ {message}</p>}
    {loading ? <p className="inventory-empty">Cargando proveedores…</p> : !error && suppliers.length === 0 ? <p className="inventory-empty">Aún no hay proveedores registrados.</p> : <div className="supplier-list">
      {suppliers.map((supplier) => <form className="supplier-row" key={`${supplier.id}-${supplier.updated_at}`} onSubmit={(event) => updateSupplier(event, supplier)}>
        <label>Nombre<input name="name" defaultValue={supplier.name} maxLength="100" required /></label>
        <label>Teléfono<input name="phone" type="tel" defaultValue={supplier.phone} maxLength="30" required /></label>
        <button className="inventory-save-button" type="submit">Guardar cambios</button>
      </form>)}
    </div>}
  </div>
}

function PurchaseManager() {
  const [purchases, setPurchases] = useState([])
  const [suppliers, setSuppliers] = useState([])
  const [ingredients, setIngredients] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  const supplierNames = Object.fromEntries(suppliers.map((supplier) => [supplier.id, supplier.name]))
  const ingredientById = Object.fromEntries(ingredients.map((ingredient) => [ingredient.id, ingredient]))

  const loadPurchases = async () => {
    if (!supabase) { setError('No se encontró la conexión con Supabase.'); setLoading(false); return }
    setLoading(true)
    const [purchaseResult, supplierResult, ingredientResult] = await Promise.all([
      supabase.from('purchase_records').select('id,purchase_date,supplier_id,inventory_item_id,quantity,amount,received,created_at').order('purchase_date', { ascending: false }).order('created_at', { ascending: false }),
      supabase.from('suppliers').select('id,name').order('name'),
      supabase.from('inventory_items').select('id,name,unit').order('name'),
    ])
    const loadError = purchaseResult.error || supplierResult.error || ingredientResult.error
    if (loadError) {
      setError(['42P01', 'PGRST205'].includes(loadError.code) ? 'Falta crear la tabla de compras en Supabase. Ejecuta supabase/purchases.sql.' : 'No se pudieron cargar las compras. Verifica las tablas y permisos de Supabase.')
    } else {
      setPurchases(purchaseResult.data || [])
      setSuppliers(supplierResult.data || [])
      setIngredients(ingredientResult.data || [])
      setError('')
    }
    setLoading(false)
  }

  useEffect(() => { loadPurchases() }, [])

  const addPurchase = async (event) => {
    event.preventDefault()
    if (!supabase) { setError('No se encontró la conexión con Supabase.'); return }
    const formElement = event.currentTarget
    const form = new FormData(formElement)
    setSaving(true); setError(''); setMessage('')
    const { error: saveError } = await supabase.from('purchase_records').insert({
      purchase_date: form.get('purchase_date'), supplier_id: form.get('supplier_id'), inventory_item_id: form.get('inventory_item_id'),
      quantity: Number(form.get('quantity')), amount: Number(form.get('amount')), received: form.get('received') === 'true',
    })
    setSaving(false)
    if (saveError) { setError('No se pudo registrar la compra. Revisa los datos y los permisos de Supabase.'); return }
    formElement.reset(); setMessage('Compra registrada.'); await loadPurchases()
  }

  const updateReceipt = async (event, purchase) => {
    event.preventDefault()
    if (!supabase) { setError('No se encontró la conexión con Supabase.'); return }
    const form = new FormData(event.currentTarget)
    setError(''); setMessage('')
    const received = form.get('received') === 'true'
    const { error: updateError } = await supabase.from('purchase_records').update({ received, updated_at: new Date().toISOString() }).eq('id', purchase.id)
    if (updateError) { setError('No se pudo actualizar el estado de recepción. Revisa los permisos de Supabase.'); return }
    setMessage('Estado de recepción actualizado.'); await loadPurchases()
  }

  const formatPurchaseDate = (date) => new Intl.DateTimeFormat('es-EC', { dateStyle: 'short', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`))

  return <div className="purchase-manager">
    <div className="inventory-toolbar"><span>Registra cada compra y su recepción</span><button type="button" onClick={loadPurchases} disabled={loading}>↻ Actualizar</button></div>
    <form className="purchase-add-form" onSubmit={addPurchase}>
      <label>Fecha<input type="date" name="purchase_date" defaultValue={today} required /></label>
      <label>Proveedor<select name="supplier_id" required defaultValue=""><option value="" disabled>Seleccionar</option>{suppliers.map((supplier) => <option key={supplier.id} value={supplier.id}>{supplier.name}</option>)}</select></label>
      <label>Insumo<select name="inventory_item_id" required defaultValue=""><option value="" disabled>Seleccionar</option>{ingredients.map((ingredient) => <option key={ingredient.id} value={ingredient.id}>{ingredient.name}</option>)}</select></label>
      <label>Cantidad<input type="number" name="quantity" min="0.001" step="0.001" placeholder="0" required /></label>
      <label>Importe ($)<input type="number" name="amount" min="0" step="0.01" placeholder="0.00" required /></label>
      <label>Recepción<select name="received" defaultValue="false"><option value="false">Pendiente</option><option value="true">Recibido</option></select></label>
      <button className="inventory-add-button" type="submit" disabled={saving || suppliers.length === 0 || ingredients.length === 0}>{saving ? 'Guardando…' : '＋ Registrar compra'}</button>
    </form>
    {(suppliers.length === 0 || ingredients.length === 0) && !loading && !error && <p className="purchase-hint">Registra al menos un proveedor y un ingrediente para poder crear compras.</p>}
    {error && <p className="inventory-feedback inventory-error" role="alert">{error}</p>}
    {message && <p className="inventory-feedback inventory-success" role="status">✓ {message}</p>}
    {loading ? <p className="inventory-empty">Cargando compras…</p> : !error && purchases.length === 0 ? <p className="inventory-empty">Todavía no hay compras registradas.</p> : !error && <div className="purchase-table-wrap"><table className="purchase-table"><thead><tr><th>Fecha</th><th>Proveedor</th><th>Insumo</th><th>Cantidad</th><th>Importe</th><th>Recepción</th></tr></thead><tbody>
      {purchases.map((purchase) => <tr key={purchase.id}><td>{formatPurchaseDate(purchase.purchase_date)}</td><td>{supplierNames[purchase.supplier_id] || 'Proveedor no disponible'}</td><td>{ingredientById[purchase.inventory_item_id]?.name || 'Insumo no disponible'}</td><td>{purchase.quantity} {ingredientById[purchase.inventory_item_id]?.unit || ''}</td><td>${Number(purchase.amount).toFixed(2)}</td><td><form className="purchase-receipt-form" onSubmit={(event) => updateReceipt(event, purchase)}><select name="received" defaultValue={purchase.received ? 'true' : 'false'} aria-label={`Recepción de compra de ${ingredientById[purchase.inventory_item_id]?.name || 'insumo'}`}><option value="false">Pendiente</option><option value="true">Recibido</option></select><button type="submit">Guardar</button></form></td></tr>)}
    </tbody></table></div>}
    <p className="purchase-stock-note">Marcar una compra como recibida solo actualiza su estado; el stock se ajusta en la sección de inventario.</p>
  </div>
}

function CookPortal() {
  const [inventorySummary, setInventorySummary] = useState({ total: 0, low: 0, lowItems: [], loading: true, hasError: false })
  return <main className="inner-page"><section className="info-page portal-page">
    <div className="portal-heading"><div><h1 className="page-title">Inventario<br /><em>de cocina.</em></h1></div></div>
    <div className="inventory-workspace">
      <section className="portal-module inventory-main" id="portal-stock"><div className="portal-module-heading"><span className="portal-module-symbol">◇</span><div><p className="eyebrow">CONTROL DE EXISTENCIAS</p><h2>Ingredientes en stock</h2></div><span className={`portal-count ${inventorySummary.low > 0 ? 'has-alert' : ''}`} title="Insumos por reponer">{inventorySummary.low}</span></div><InventoryManager onSummaryChange={setInventorySummary} />
        <section className="supplier-section" id="portal-suppliers"><div className="supplier-section-heading"><div><p className="eyebrow">ABASTECIMIENTO</p><h2>Proveedores</h2></div><span className="supplier-section-icon">＋</span></div><SupplierManager /></section>
        <section className="purchase-section" id="portal-purchases"><div className="supplier-section-heading"><div><p className="eyebrow">COMPRAS Y RECEPCIÓN</p><h2>Registro de compras</h2></div><span className="supplier-section-icon">↗</span></div><PurchaseManager /></section>
      </section>
      <aside className="inventory-notifications" aria-live="polite"><div className="notification-heading"><span className="notification-bell">!</span><div><p className="eyebrow">AVISOS</p><h2>Notificaciones</h2></div></div>{inventorySummary.lowItems.length > 0 ? <><p className="notification-summary">{inventorySummary.low} {inventorySummary.low === 1 ? 'insumo necesita' : 'insumos necesitan'} reposición.</p><ul>{inventorySummary.lowItems.map((item) => <li key={item.id}><strong>{item.name}</strong><span>{item.quantity} {item.unit} · mínimo {item.min_quantity} {item.unit}</span></li>)}</ul></> : <p className="notification-clear">{inventorySummary.loading ? 'Cargando estado del inventario…' : inventorySummary.hasError ? 'No se pudo consultar el stock. Revisa el panel de inventario.' : 'Sin alertas de stock por ahora.'}</p>}</aside>
    </div>
  </section></main>
}

function RecipesPage({ onNavigate }) {
  return <main className="inner-page"><section className="info-page recipes-page">
    <p className="eyebrow"><span className="eyebrow-line" /> RECETARIO DEL EQUIPO</p>
    <div className="recipe-page-heading"><div><h1 className="page-title">Recetas<br /><em>de cocina.</em></h1><p>Preparaciones de referencia para mantener sabor y consistencia en cada porción.</p></div><span className="recipe-pax-stamp">PORCIÓN<br /><strong>1 PAX</strong></span></div>
    <div className="recipe-grid">{recipes.map((recipe, index) => <article className="recipe-card" key={recipe.name}>
      <div className="recipe-image" style={{ backgroundImage: `url('${recipe.image}')` }}><span>{recipe.category}</span><b>{String(index + 1).padStart(2, '0')}</b></div>
      <div className="recipe-content"><h2>{recipe.name}</h2><div className="recipe-columns"><section><h3>Ingredientes</h3><ul>{recipe.ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}</ul></section><section><h3>Preparación</h3><ol>{recipe.steps.map((step) => <li key={step}>{step}</li>)}</ol></section></div><p className="recipe-yield"><span>Rendimiento</span><strong>1 pax · 1 porción</strong></p></div>
    </article>)}</div>
    <button className="recipe-back-button" type="button" onClick={() => onNavigate('/portal-trabajo')}>← Volver al portal de trabajo</button>
  </section></main>
}

function CookOrdersPage() {
  const [orders, setOrders] = useState([])
  const [statusFilter, setStatusFilter] = useState('pendiente')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  const loadOrders = async () => {
    if (!supabase) { setError('No se encontró la conexión con Supabase.'); setLoading(false); return }
    setLoading(true)
    const { data, error: loadError } = await supabase.from('orders').select('*').in('status', ['pendiente', 'en_preparacion']).order('created_at', { ascending: true })
    if (loadError) {
      setError(['42P01', 'PGRST205'].includes(loadError.code) ? 'Falta crear la tabla de pedidos. Ejecuta supabase/orders.sql en Supabase.' : 'No se pudieron cargar los pedidos. Verifica la sesión y los permisos del equipo.')
    } else { setOrders(data || []); setError('') }
    setLoading(false)
  }

  useEffect(() => { loadOrders() }, [])

  const changeStatus = async (order, nextStatus) => {
    if (!supabase) { setError('No se encontró la conexión con Supabase.'); return }
    setUpdatingId(order.id); setError(''); setMessage('')
    const { error: updateError } = await supabase.from('orders').update({ status: nextStatus, updated_at: new Date().toISOString() }).eq('id', order.id)
    setUpdatingId(null)
    if (updateError) { setError('No se pudo actualizar el pedido. Revisa los permisos de cocinero en Supabase.'); return }
    setMessage(nextStatus === 'en_preparacion' ? `${order.order_number} pasó a preparación.` : `${order.order_number} quedó listo.`)
    await loadOrders()
  }

  const pendingOrders = orders.filter((order) => order.status === 'pendiente')
  const preparingOrders = orders.filter((order) => order.status === 'en_preparacion')
  const visibleOrders = statusFilter === 'pendiente' ? pendingOrders : preparingOrders
  const formatDate = (date) => new Intl.DateTimeFormat('es-EC', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(date))
  const formatPrice = (price) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(price))

  return <main className="inner-page"><section className="info-page cook-orders-page">
    <p className="eyebrow"><span className="eyebrow-line" /> PANEL DE COCINA</p><h1 className="page-title">Pedidos<br /><em>en cocina.</em></h1>
    <div className="orders-toolbar"><div className="order-status-tabs" role="tablist" aria-label="Estado de pedidos"><button type="button" role="tab" aria-selected={statusFilter === 'pendiente'} className={statusFilter === 'pendiente' ? 'active' : ''} onClick={() => setStatusFilter('pendiente')}>Pendientes <span>{pendingOrders.length}</span></button><button type="button" role="tab" aria-selected={statusFilter === 'en_preparacion'} className={statusFilter === 'en_preparacion' ? 'active' : ''} onClick={() => setStatusFilter('en_preparacion')}>En preparación <span>{preparingOrders.length}</span></button></div><button type="button" className="orders-refresh" onClick={loadOrders} disabled={loading}>↻ Actualizar pedidos</button></div>
    {error && <p className="inventory-feedback inventory-error" role="alert">{error}</p>}
    {message && <p className="inventory-feedback inventory-success" role="status">✓ {message}</p>}
    {loading ? <p className="inventory-empty">Cargando pedidos…</p> : visibleOrders.length === 0 ? <div className="orders-empty"><span>✓</span><h2>{statusFilter === 'pendiente' ? 'No hay pedidos pendientes' : 'No hay pedidos en preparación'}</h2><p>Los nuevos pedidos del menú aparecerán aquí automáticamente.</p></div> : <div className="cook-order-list">
      {visibleOrders.map((order) => <article className={`cook-order-card ${order.is_demo ? 'is-demo-order' : ''}`} key={order.id}>
        <header className="cook-order-header"><div><span className="cook-order-number">{order.order_number}</span>{order.is_demo && <span className="demo-order-badge">EJEMPLO</span>}</div><span className={`cook-order-status ${order.status}`}>{order.status === 'pendiente' ? 'Pendiente' : 'En preparación'}</span></header>
        <p className="cook-order-time">{formatDate(order.created_at)}</p>
        <div className="cook-order-info"><div><span>CLIENTE</span><strong>{order.customer_name}</strong></div><div><span>TELÉFONO</span><strong>{order.phone}</strong></div><div><span>ENTREGA</span><strong>{order.delivery_method === 'delivery' ? `A domicilio · ${order.address}` : 'Retiro en el local'}</strong></div><div><span>PAGO</span><strong>{order.payment_method === 'cash' ? 'Efectivo' : 'Transferencia por coordinar'}</strong></div></div>
        <div className="cook-order-items"><h3>Detalle del pedido</h3><ul>{(order.items || []).map((item, index) => <li key={`${item.name}-${index}`}><span>{item.quantity} × {item.name}{item.toppings?.length > 0 && <small>Extras: {item.toppings.join(', ')}</small>}</span><strong>{formatPrice(Number(item.price) * Number(item.quantity))}</strong></li>)}</ul><p className="cook-order-total"><span>Total</span><strong>{formatPrice(order.total)}</strong></p></div>
        {order.notes && <p className="cook-order-notes"><strong>Nota:</strong> {order.notes}</p>}
        <button className="cook-order-action" type="button" disabled={updatingId === order.id} onClick={() => changeStatus(order, order.status === 'pendiente' ? 'en_preparacion' : 'listo')}>{updatingId === order.id ? 'Actualizando…' : order.status === 'pendiente' ? 'Iniciar preparación →' : 'Marcar como listo ✓'}</button>
      </article>)}
    </div>}
  </section></main>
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
  const [orderError, setOrderError] = useState('')
  const [submittingOrder, setSubmittingOrder] = useState(false)
  const updateQuantity = (dishNumber, amount) => setQuantities((current) => ({
    ...current,
    [dishNumber]: Math.max(0, (current[dishNumber] || 0) + amount),
  }))
  const toggleTopping = (productNumber, toppingId) => setSelectedToppings((current) => ({
    ...current,
    [productNumber]: { ...current[productNumber], [toppingId]: !current[productNumber]?.[toppingId] },
  }))
  const getProductToppings = (product) => (product.toppings || []).filter((topping) => selectedToppings[product.number]?.[topping.id])
  const getUnitPrice = (product) => product.price + getProductToppings(product).reduce((sum, topping) => sum + topping.price, 0)
  const totalItems = Object.values(quantities).reduce((sum, quantity) => sum + quantity, 0)
  const formatPrice = (price) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)
  const selectedItems = allProducts.filter((product) => quantities[product.number] > 0)
  const totalPrice = selectedItems.reduce((sum, product) => sum + getUnitPrice(product) * quantities[product.number], 0)
  const submitOrder = async (event) => {
    event.preventDefault()
    if (!supabase) { setOrderError('No está disponible la conexión para enviar el pedido. Intenta más tarde.'); return }
    const form = new FormData(event.currentTarget)
    const orderId = `BUR-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`
    const orderItems = selectedItems.map((product) => ({ name: product.name, quantity: quantities[product.number], price: getUnitPrice(product), toppings: getProductToppings(product).map((topping) => topping.name) }))
    const orderAddress = deliveryMethod === 'delivery' ? String(form.get('address')).trim() : 'Retiro en el local'
    const orderPayload = {
      order_number: orderId,
      customer_name: String(form.get('customerName')).trim(),
      phone: String(form.get('phone')).trim(),
      delivery_method: deliveryMethod,
      address: orderAddress,
      payment_method: paymentMethod,
      items: orderItems,
      total: totalPrice,
      notes: String(form.get('notes') || '').trim(),
      status: 'pendiente',
      is_demo: false,
    }
    setSubmittingOrder(true); setOrderError('')
    const { error: saveError } = await supabase.from('orders').insert(orderPayload)
    setSubmittingOrder(false)
    if (saveError) {
      setOrderError('No se pudo enviar. Comprueba que ejecutaste supabase/orders.sql en Supabase e intenta de nuevo.')
      return
    }
    setConfirmation({
      id: orderId,
      name: orderPayload.customer_name,
      phone: orderPayload.phone,
      address: orderAddress,
      delivery: deliveryMethod === 'delivery' ? 'A domicilio' : 'Retiro en el local',
      payment: paymentMethod === 'cash' ? 'Efectivo' : 'Transferencia por coordinar',
      items: orderItems,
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
        {product.toppings?.length > 0 && <fieldset className="product-toppings"><legend>Personaliza con extras</legend>{product.toppings.map((topping) => <label key={topping.id}><input type="checkbox" checked={Boolean(selectedToppings[product.number]?.[topping.id])} onChange={() => toggleTopping(product.number, topping.id)} /><span>{topping.name}</span><strong>+{formatPrice(topping.price)}</strong></label>)}</fieldset>}
        <div className="product-order"><span>Cantidad</span><div className="quantity-stepper"><button type="button" onClick={() => updateQuantity(product.number, -1)} disabled={quantity === 0} aria-label={`Quitar una ${product.name}`}>−</button><output aria-live="polite">{quantity}</output><button type="button" onClick={() => updateQuantity(product.number, 1)} aria-label={`Agregar una ${product.name}`}>+</button></div></div>
      </div>
    </article>
  })}</div>
  const renderCategoryTitle = (title) => <div className="fries-heading"><span className="eyebrow-line" /><h2 className="menu-category-title">{title}</h2><span className="eyebrow-line" /></div>

  return <main className="inner-page"><section className="menu-section">
    <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> LO QUE SALE DE MI COCINA</p><h1 className="page-title">Nuestro<br /><em>menú.</em></h1></div><p className="section-intro">Se busca mantener ingredientes de calidad y una buena técnica, cuidando cada detalle.</p></div>
    <div className="order-summary" aria-live="polite"><div className="summary-count"><span>Tu pedido</span><strong>{totalItems} {totalItems === 1 ? 'producto' : 'productos'}</strong></div><div className="summary-total"><span>Subtotal</span><strong>{formatPrice(totalPrice)}</strong></div><button className="checkout-button" type="button" disabled={totalItems === 0} onClick={() => setCheckoutOpen(true)}>Continuar pedido <span>→</span></button></div>
    <h2 className="menu-category-title">Hamburguesas</h2>
    {renderProductGrid(burgerProducts)}
    {renderCategoryTitle('Acompañantes')}
    {renderProductGrid(sides)}
    {renderCategoryTitle('Papas artesanales')}
    {renderProductGrid(fries)}
    {renderCategoryTitle('Bebidas')}
    {renderProductGrid(beverages)}
    <p className="menu-footnote">Precios sugeridos en dólares; puedes ajustarlos según tus costos.</p>
    {checkoutOpen && <div className="checkout-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCheckoutOpen(false) }}>
      <section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
        <header className="checkout-header"><div><p className="eyebrow"><span className="eyebrow-line" /> CASI LISTO</p><h2 id="checkout-title">Completa tu pedido</h2></div><button className="modal-close" type="button" onClick={() => setCheckoutOpen(false)} aria-label="Cerrar">×</button></header>
        <form onSubmit={submitOrder} onChange={() => setOrderError('')}>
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
          {orderError && <p className="order-submit-error" role="alert">{orderError}</p>}
          <button className="checkout-submit" type="submit" disabled={submittingOrder}>{submittingOrder ? 'Enviando pedido…' : 'Enviar pedido a cocina'} <span>→</span></button>
          <p className="checkout-note">El pedido se guardará para el equipo de cocina. El pago no se procesa en esta página.</p>
        </form>
      </section>
    </div>}
    {confirmation && <div className="checkout-overlay"><section className="confirmation-modal" role="dialog" aria-modal="true" aria-labelledby="confirmation-title">
      <span className="confirmation-check">✓</span><p className="eyebrow">RESUMEN GENERADO · {confirmation.id}</p><h2 id="confirmation-title">¡Gracias, {confirmation.name}!</h2><p className="confirmation-lead">Tu pedido quedó listo para coordinar.</p>
      <div className="confirmation-details"><p><strong>Entrega:</strong> {confirmation.delivery}{confirmation.delivery === 'A domicilio' ? ` · ${confirmation.address}` : ''}</p><p><strong>Contacto:</strong> {confirmation.phone}</p><p><strong>Pago:</strong> {confirmation.payment}</p>{confirmation.items.map((item) => <p key={item.name}><span>{item.quantity} × {item.name}{item.toppings.length > 0 && <small className="receipt-extras">Extras: {item.toppings.join(', ')}</small>}</span><strong>{formatPrice(item.quantity * item.price)}</strong></p>)}<p className="confirmation-total"><strong>Subtotal</strong><strong>{formatPrice(confirmation.total)}</strong></p></div>
      <p className="checkout-note">Tu pedido quedó registrado y enviado a cocina. El pago se coordinará según la opción seleccionada.</p><button className="checkout-submit" type="button" onClick={() => setConfirmation(null)}>Volver al menú</button>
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
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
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
  useEffect(() => {
    if (!supabase) { setAuthLoading(false); return }
    let active = true
    const loadSession = async (session) => {
      if (!session?.user) { if (active) { setUser(null); setRole(null); setAuthLoading(false) }; return }
      const { data } = await supabase.from('user_roles').select('role').eq('user_id', session.user.id).maybeSingle()
      if (active) { setUser(data ? session.user : null); setRole(data?.role ?? null); setAuthLoading(false) }
    }
    supabase.auth.getSession().then(({ data }) => loadSession(data.session))
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => { window.setTimeout(() => loadSession(session), 0) })
    return () => { active = false; listener.subscription.unsubscribe() }
  }, [])
  const signOut = async () => { if (supabase) await supabase.auth.signOut(); setUser(null); setRole(null); navigate('/') }
  let page = <HomePage onNavigate={navigate} />
  if (path === '/menu') page = <MenuPage />
  if (path === '/local') page = <InfoPage type="local" onNavigate={navigate} />
  if (path === '/contactos') page = <InfoPage type="contactos" onNavigate={navigate} />
  if (path === '/ingreso') page = <LoginPage onNavigate={navigate} onLogin={(nextUser, nextRole) => { setUser(nextUser); setRole(nextRole) }} />
  if (path === '/portal-trabajo') page = authLoading ? <main className="inner-page"><section className="info-page"><p>Cargando acceso…</p></section></main> : user && role === 'cocinero' ? <CookPortal /> : <LoginPage onNavigate={navigate} onLogin={(nextUser, nextRole) => { setUser(nextUser); setRole(nextRole) }} />
  if (path === '/pedidos-cocina') page = authLoading ? <main className="inner-page"><section className="info-page"><p>Cargando acceso…</p></section></main> : user && role === 'cocinero' ? <CookOrdersPage /> : <LoginPage onNavigate={navigate} onLogin={(nextUser, nextRole) => { setUser(nextUser); setRole(nextRole) }} />
  if (path === '/recetas') page = authLoading ? <main className="inner-page"><section className="info-page"><p>Cargando acceso…</p></section></main> : user && role === 'cocinero' ? <RecipesPage onNavigate={navigate} /> : <LoginPage onNavigate={navigate} onLogin={(nextUser, nextRole) => { setUser(nextUser); setRole(nextRole) }} />
  return <><Header currentPath={path} onNavigate={navigate} user={user} role={role} onSignOut={signOut} />{page}<Footer onNavigate={navigate} /></>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
