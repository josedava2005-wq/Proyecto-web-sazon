import { calcularPorcentajeDiario, formatearCantidad } from '../../utils/formatoNutricional'
import styles from './TablaNutricional.module.css'

export default function FilaNutriente({ nombre, valor, unidad, valorDiario, esDetalle = false }) {
  const porcentaje = calcularPorcentajeDiario(valor, valorDiario)

  return (
    <tr>
      <th scope="row" className={`${styles.nombre} ${esDetalle ? styles.detalle : ''}`}>
        {nombre}
      </th>
      <td className={styles.numero}>{formatearCantidad(valor, unidad)}</td>
      <td className={styles.numero}>
        {porcentaje === null ? (
          <span aria-label="Sin valor diario de referencia">—</span>
        ) : (
          <div className={styles.valorDiario}>
            <progress className={styles.barra} max={100} value={Math.min(porcentaje, 100)} aria-hidden="true" />
            <span>{porcentaje}%</span>
          </div>
        )}
      </td>
    </tr>
  )
}
