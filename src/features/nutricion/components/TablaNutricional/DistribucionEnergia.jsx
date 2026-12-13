import { calcularDistribucion } from '../../utils/formatoNutricional'
import styles from './TablaNutricional.module.css'

export default function DistribucionEnergia({ nutrientes = [] }) {
  const distribucion = calcularDistribucion(nutrientes)
  if (distribucion.length === 0) return null

  const tramos = distribucion.map((macro, indice) => ({
    ...macro,
    inicio: distribucion.slice(0, indice).reduce((suma, { porcentaje }) => suma + porcentaje, 0),
  }))

  return (
    <div className={styles.distribucion}>
      <h3 className={styles.subtitulo}>Distribución de energía</h3>
      <svg className={styles.barraEnergia} viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true">
        {tramos.map(({ id, inicio, porcentaje }) => (
          <rect key={id} className={styles[id]} x={inicio} y="0" width={porcentaje} height="4" />
        ))}
      </svg>
      <ul className={styles.leyenda} role="list">
        {distribucion.map(({ id, nombre, porcentaje }) => (
          <li key={id}>
            <strong>{porcentaje}%</strong>
            <span className={styles.macroNombre}>
              <span className={`${styles.punto} ${styles[id]}`} aria-hidden="true" />
              {nombre}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
