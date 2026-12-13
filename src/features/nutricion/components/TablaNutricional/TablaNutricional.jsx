import { useTablaNutricional } from '../../hooks/useTablaNutricional'
import DetalleNutricional from './DetalleNutricional'
import styles from './TablaNutricional.module.css'

export default function TablaNutricional({ idReceta, onAgregar }) {
  const { tabla, cargando, error, reintentar } = useTablaNutricional(idReceta)
  const tieneDatos = Boolean(tabla?.nutrientes?.length)

  return (
    <section className={styles.tarjeta} aria-labelledby="titulo-tabla-nutricional">
      <header className={styles.encabezado}>
        <h2 id="titulo-tabla-nutricional">Información nutricional</h2>
        <span>{tabla ? `${tabla.nombreReceta} · elige tu porción` : 'Valores por porción de la receta'}</span>
      </header>

      {cargando && <div role="status">Cargando información nutricional…</div>}

      {!cargando && error && (
        <div role="alert" className={styles.error}>
          <span>{error}</span>
          <button type="button" className={styles.boton} onClick={reintentar}>
            Reintentar
          </button>
        </div>
      )}

      {!cargando && !error && !tieneDatos && <div>No hay información nutricional para mostrar.</div>}

      {!cargando && !error && tieneDatos && <DetalleNutricional key={tabla.id} {...tabla} onAgregar={onAgregar} />}
    </section>
  )
}
