import { usePerfilAlimentario } from '../../hooks/usePerfilAlimentario'
import styles from './PerfilAlimentario.module.css'

export default function PerfilAlimentario() {
  const { restricciones, cargando, guardando, error, alternarRestriccion } = usePerfilAlimentario()

  return (
    <section className={styles.perfil} aria-labelledby="titulo-perfil-alimentario">
      <h2 id="titulo-perfil-alimentario">Mis preferencias alimentarias</h2>

      {cargando && <p role="status">Cargando preferencias…</p>}
      {error && <p role="alert">{error}</p>}
      {!cargando && !error && restricciones.length === 0 && <p>No hay preferencias para mostrar.</p>}

      {restricciones.length > 0 && (
        <ul className={styles.listaChips} role="list">
          {restricciones.map(({ nombre, activa }) => (
            <li key={nombre}>
              <button
                type="button"
                className={`${styles['nutricion-perfil-chip']} ${activa ? styles.activo : ''}`}
                aria-pressed={activa}
                aria-disabled={guardando}
                onClick={() => alternarRestriccion(nombre)}
              >
                {nombre} <span aria-hidden="true">· {activa ? 'Activa' : 'Inactiva'}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
