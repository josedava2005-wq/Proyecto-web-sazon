import styles from './AvisosNutricionales.module.css'

export default function AvisosNutricionales({ avisos = [] }) {
  if (avisos.length === 0) return null

  return (
    <div className={styles['nutricion-aviso-lista']}>
      {avisos.map(({ clave, mensaje, sugerencia }) => (
        <article key={clave} className={styles['nutricion-aviso-card']} role="alert">
          <span className={styles['nutricion-aviso-icono']} role="img" aria-label="Advertencia">
            ⚠
          </span>
          <p>
            <strong>Revisa:</strong> {mensaje} <strong>Sugerencia:</strong> {sugerencia}
          </p>
        </article>
      ))}
    </div>
  )
}