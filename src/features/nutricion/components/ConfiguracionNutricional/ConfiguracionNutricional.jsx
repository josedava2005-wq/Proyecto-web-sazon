import { useConfiguracionNutricional } from '../../hooks/useConfiguracionNutricional'
import styles from './ConfiguracionNutricional.module.css'

export default function ConfiguracionNutricional() {
  const { configuracion, cargando, guardando, mensaje, guardarConfiguracion } =
    useConfiguracionNutricional()

  async function enviarFormulario(evento) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)

    await guardarConfiguracion({
      caloriasObjetivo: Number(datos.get('caloriasObjetivo')),
      proteinasObjetivo: datos.get('proteinasObjetivo') ? Number(datos.get('proteinasObjetivo')) : null,
      carbohidratosObjetivo: datos.get('carbohidratosObjetivo') ? Number(datos.get('carbohidratosObjetivo')) : null,
      grasasObjetivo: datos.get('grasasObjetivo') ? Number(datos.get('grasasObjetivo')) : null,
      restriccionesDetalladas: String(datos.get('restriccionesDetalladas')).trim(),
    })
  }

  return (
    <section className={styles.panel} aria-labelledby="titulo-configuracion-nutricional">
      <h2 id="titulo-configuracion-nutricional">Configuración nutricional</h2>

      {cargando ? (
        <p role="status">Cargando configuración…</p>
      ) : (
        <form className={styles.formulario} onSubmit={enviarFormulario}>
          <fieldset className={styles.grupo} disabled={guardando}>
            <legend>Metas y restricciones</legend>

            <label htmlFor="calorias-objetivo">Meta diaria de calorías (kcal)</label>
            <input
              id="calorias-objetivo"
              name="caloriasObjetivo"
              type="number"
              min="1"
              max="10000"
              step="1"
              required
              defaultValue={configuracion?.caloriasObjetivo}
            />

            <label htmlFor="proteinas-objetivo">Meta diaria de proteínas (g)</label>
            <input id="proteinas-objetivo" name="proteinasObjetivo" type="number" min="1" max="1000" step="1" defaultValue={configuracion?.proteinasObjetivo ?? ''} />

            <label htmlFor="carbohidratos-objetivo">Meta diaria de carbohidratos (g)</label>
            <input id="carbohidratos-objetivo" name="carbohidratosObjetivo" type="number" min="1" max="2000" step="1" defaultValue={configuracion?.carbohidratosObjetivo ?? ''} />

            <label htmlFor="grasas-objetivo">Meta diaria de grasas (g)</label>
            <input id="grasas-objetivo" name="grasasObjetivo" type="number" min="1" max="1000" step="1" defaultValue={configuracion?.grasasObjetivo ?? ''} />

            <label htmlFor="restricciones-detalladas">Restricciones detalladas (opcional)</label>
            <textarea
              id="restricciones-detalladas"
              name="restriccionesDetalladas"
              rows="3"
              maxLength={500}
              defaultValue={configuracion?.restriccionesDetalladas}
            />
          </fieldset>

          <button type="submit" className={styles.guardar} disabled={guardando}>
            {guardando ? 'Guardando…' : 'Guardar configuración'}
          </button>
        </form>
      )}

      {mensaje && <p role="alert">{mensaje}</p>}
    </section>
  )
}
