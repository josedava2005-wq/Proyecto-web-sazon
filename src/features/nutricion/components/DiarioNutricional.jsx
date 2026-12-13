import { useEffect, useMemo, useState } from 'react'
import { diarioNutricionalService } from '../services/diarioNutricionalService'
import { calcularTotales, COMIDAS, escalarAlimento, nutrienteDe } from '../utils/calculosDiario'
import { formatearNumero } from '../utils/formatoNutricional'
import styles from './DiarioNutricional.module.css'

function hoyLocal() {
  const ahora = new Date()
  return `${ahora.getFullYear()}-${String(ahora.getMonth() + 1).padStart(2, '0')}-${String(ahora.getDate()).padStart(2, '0')}`
}

const MACROS = [
  { id: 'proteinas', label: 'Proteínas', objetivo: 'proteinasObjetivo', color: 'proteinas' },
  { id: 'carbohidratos', label: 'Carbohidratos', objetivo: 'carbohidratosObjetivo', color: 'carbohidratos' },
  { id: 'grasa-total', label: 'Grasas', objetivo: 'grasasObjetivo', color: 'grasas' },
]

export default function DiarioNutricional({ userId, configuracion }) {
  const [fecha, setFecha] = useState(hoyLocal)
  const [estadoDiario, setEstadoDiario] = useState(() => ({
    userId,
    fecha: hoyLocal(),
    registros: diarioNutricionalService.obtenerRegistros(userId, hoyLocal()),
  }))
  const registros = estadoDiario.userId === userId && estadoDiario.fecha === fecha
    ? estadoDiario.registros
    : diarioNutricionalService.obtenerRegistros(userId, fecha)
  const [comida, setComida] = useState('desayuno')
  const [edicion, setEdicion] = useState(null)
  const [error, setError] = useState('')
  const totales = useMemo(() => calcularTotales(registros), [registros])

  function guardar(registrosActualizados) {
    setEstadoDiario({ userId, fecha, registros: registrosActualizados })
    setError('')
  }

  function agregar(alimento) {
    try {
      const registro = diarioNutricionalService.agregar(userId, fecha, { ...alimento, comida })
      guardar([...registros, registro])
    } catch {
      setError('No se pudo guardar el alimento en este navegador.')
    }
  }

  useEffect(() => {
    function manejarAgregar(evento) {
      if (evento.detail) agregar(evento.detail)
    }
    window.addEventListener('nutricion:agregar-alimento', manejarAgregar)
    return () => window.removeEventListener('nutricion:agregar-alimento', manejarAgregar)
  })

  function cambiarGramos(registro, gramos) {
    const cambios = escalarAlimento(registro, gramos)
    if (cambios) guardar(diarioNutricionalService.actualizar(userId, fecha, registro.id, cambios))
  }

  function eliminar(registro) {
    guardar(diarioNutricionalService.eliminar(userId, fecha, registro.id))
  }

  return (
    <section className={styles.diario} aria-labelledby="titulo-diario">
      <header className={styles.encabezado}>
        <div><h2 id="titulo-diario">Mi diario nutricional</h2><p>Registra y ajusta lo que consumes durante el día.</p></div>
        <label>Fecha <input type="date" value={fecha} onChange={(evento) => setFecha(evento.target.value)} /></label>
      </header>

      <div className={styles.resumen}>
        <div><span>Calorías registradas</span><strong>{formatearNumero(totales.energia)} kcal</strong></div>
        {configuracion?.caloriasObjetivo > 0 ? (
          <div><span>Meta · {Math.round((totales.energia / configuracion.caloriasObjetivo) * 100)}%</span><strong>{formatearNumero(Math.max(configuracion.caloriasObjetivo - totales.energia, 0))} kcal restantes</strong>
            <div className={styles.progreso} role="progressbar" aria-label="Progreso de calorías" aria-valuemin="0" aria-valuemax={configuracion.caloriasObjetivo} aria-valuenow={totales.energia}>
              <span style={{ width: `${Math.min((totales.energia / configuracion.caloriasObjetivo) * 100, 100)}%` }} />
            </div>
            <small>{totales.energia >= configuracion.caloriasObjetivo ? (totales.energia > configuracion.caloriasObjetivo ? 'Superaste la meta diaria.' : 'Alcanzaste la meta diaria.') : `Te faltan ${formatearNumero(configuracion.caloriasObjetivo - totales.energia)} kcal.`}</small>
          </div>
        ) : <p>Configura tu meta de calorías para ver el progreso diario.</p>}
      </div>

      <div className={styles.macros}>
        {MACROS.map((macro) => {
          const objetivo = Number(configuracion?.[macro.objetivo])
          const consumido = totales[macro.id] || 0
          const porcentaje = objetivo > 0 ? (consumido / objetivo) * 100 : 0
          return <article className={styles.macro} key={macro.id}>
            <div><strong>{macro.label}</strong><span>{formatearNumero(consumido)} g{objetivo > 0 ? ` / ${formatearNumero(objetivo)} g` : ''}</span></div>
            {objetivo > 0 ? <><div className={`${styles.progreso} ${styles[macro.color]}`} role="progressbar" aria-label={`Progreso de ${macro.label}`} aria-valuemin="0" aria-valuemax={objetivo} aria-valuenow={consumido}><span style={{ width: `${Math.min(porcentaje, 100)}%` }} /></div><small>{formatearNumero(Math.max(objetivo - consumido, 0))} g restantes · {Math.round(porcentaje)}%</small></> : <small>Configura un objetivo personal en tus metas.</small>}
          </article>
        })}
      </div>

      <label className={styles.selectorComida}>Agregar a
        <select value={comida} onChange={(evento) => setComida(evento.target.value)}>{COMIDAS.map(({ id, nombre }) => <option key={id} value={id}>{nombre}</option>)}</select>
      </label>

      {error && <p role="alert">{error}</p>}
      {COMIDAS.map(({ id, nombre }) => {
        const alimentos = registros.filter((registro) => registro.comida === id)
        const subtotal = calcularTotales(alimentos)
        return <section className={styles.comida} key={id} aria-labelledby={`comida-${id}`}>
          <h3 id={`comida-${id}`}>{nombre}<span>{formatearNumero(subtotal.energia)} kcal</span></h3>
          {alimentos.length === 0 ? <p className={styles.vacio}>Todavía no agregas alimentos.</p> : alimentos.map((registro) => {
            const editando = edicion?.id === registro.id
            const gramosEditados = editando ? edicion.gramos : registro.gramos
            const gramosValidos = Number.isInteger(Number(gramosEditados)) && Number(gramosEditados) >= 1 && Number(gramosEditados) <= 10000
            return <article className={styles.alimento} key={registro.id}>
            <div><strong>{registro.nombre}</strong><span>{formatearNumero(registro.energia)} kcal</span></div>
            <label>Gramos <input type="number" min="1" max="10000" step="1" value={gramosEditados} aria-invalid={editando && !gramosValidos} onChange={(evento) => { setEdicion({ id: registro.id, gramos: evento.target.value }); cambiarGramos(registro, evento.target.value) }} onBlur={(evento) => { if (Number.isInteger(Number(evento.target.value)) && Number(evento.target.value) >= 1 && Number(evento.target.value) <= 10000) setEdicion(null) }} onKeyDown={(evento) => { if (evento.key === 'Enter') evento.currentTarget.blur() }} /></label>
            <button type="button" onClick={() => eliminar(registro)} aria-label={`Eliminar ${registro.nombre} de ${nombre}`}>Eliminar</button>
            <small>{['proteinas', 'carbohidratos', 'grasa-total'].map((macro) => `${macro === 'grasa-total' ? 'Grasas' : macro}: ${formatearNumero(nutrienteDe(registro, macro))} g`).join(' · ')}</small>
          {editando && !gramosValidos && <small role="alert">Ingresa entre 1 y 10.000 gramos.</small>}
          </article>
          })}
        </section>
      })}
      <p className={styles.nota}>El diario se guarda en este navegador y dispositivo. Aún no existe un endpoint de backend para sincronizarlo.</p>
    </section>
  )
}
