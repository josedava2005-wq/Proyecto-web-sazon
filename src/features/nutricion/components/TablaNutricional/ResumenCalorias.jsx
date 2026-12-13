import { formatearNumero, formatearPorcentaje } from '../../utils/formatoNutricional'
import styles from './TablaNutricional.module.css'

export default function ResumenCalorias({ calorias, unidad, gramos, porcentaje }) {
  return (
    <div className={styles.calorias} aria-live="polite">
      <div className={styles.caloriasTexto}>
        <span className={styles.caloriasEtiqueta}>Calorías en {formatearNumero(gramos)} g</span>
        <span>
          <strong className={styles.caloriasValor}>{formatearNumero(calorias)}</strong> {unidad}
        </span>
      </div>
      <div className={styles.anillo}>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle className={styles.anilloFondo} cx="50" cy="50" r="43" />
          <circle
            className={styles.anilloValor}
            cx="50"
            cy="50"
            r="43"
            pathLength="100"
            strokeDasharray={`${Math.min(porcentaje ?? 0, 100)} 100`}
            transform="rotate(-90 50 50)"
          />
        </svg>
        <span className={styles.anilloTexto}>
          <strong>{formatearPorcentaje(porcentaje)}</strong>
          <small>del día</small>
        </span>
      </div>
    </div>
  )
}
