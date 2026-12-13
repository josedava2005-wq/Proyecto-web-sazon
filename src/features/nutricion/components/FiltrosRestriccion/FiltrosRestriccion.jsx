import { useState } from 'react'
import { useRecetasFiltradas } from '../../hooks/useRecetasFiltradas'
import styles from './FiltrosRestriccion.module.css'

const RESTRICCIONES = [
  'Sin lactosa',
  'Sin gluten',
  'Bajo en sodio',
  'Vegetariano',
  'Vegano',
  'Bajo en azúcar',
]

export default function FiltrosRestriccion() {
  const [activos, setActivos] = useState([])
  const { recetas, perfil, cargando, error } = useRecetasFiltradas(activos)

  function alternar(nombre) {
    if (activos.includes(nombre)) {
      setActivos(activos.filter((item) => item !== nombre))
    } else {
      setActivos([...activos, nombre])
    }
  }

  return (
    <section className={styles.filtros} aria-labelledby="titulo-filtros-restriccion">
      <h2 id="titulo-filtros-restriccion">Filtrar recetas por restricción</h2>

      <ul className={styles.listaFiltros} role="list">
        {RESTRICCIONES.map((nombre) => {
          const activo = activos.includes(nombre)

          return (
            <li key={nombre}>
              <button
                type="button"
                className={`${styles['nutricion-filtro-btn']} ${activo ? styles.activo : ''}`}
                aria-pressed={activo}
                onClick={() => alternar(nombre)}
              >
                {activo && <span aria-hidden="true">✓ </span>}
                {nombre}
              </button>
            </li>
          )
        })}
      </ul>

      {cargando && <p role="status">Cargando recetas…</p>}
      {error && <p role="alert">{error}</p>}
      {!cargando && !error && recetas.length === 0 && (
        <p role="alert" className={styles.vacio}>
          Ninguna receta cumple con todos los filtros que elegiste. Prueba quitando alguno.
        </p>
      )}

      {recetas.length > 0 && (
        <ul className={styles.listaRecetas} role="list">
          {recetas.map((receta) => {
            const advertencias = perfil.filter((item) => !receta.restricciones.includes(item.nombre))

            return (
              <li key={receta.id} className={styles.tarjeta}>
                <h3>{receta.nombre}</h3>
                <p>{receta.descripcion}</p>
                <p className={styles.etiquetas}>{receta.restricciones.join(' · ')}</p>
                {advertencias.map((item) => (
                  <p key={item.nombre} className={styles['nutricion-filtro-advertencia']}>
                    ⚠ No apta para tu perfil: {item.nombre}
                  </p>
                ))}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
