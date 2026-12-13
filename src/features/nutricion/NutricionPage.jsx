import { useState } from 'react'
import styles from './NutricionPage.module.css'
import { INFORMACION_NUTRICIONAL } from './data/tablaNutricionalSeed'
import { useAuth } from '@/core/context/useAuth'
import { useConfiguracionNutricional } from './hooks/useConfiguracionNutricional'
import DiarioNutricional from './components/DiarioNutricional'
import PerfilAlimentario from './components/PerfilAlimentario/PerfilAlimentario'
import ConfiguracionNutricional from './components/ConfiguracionNutricional/ConfiguracionNutricional'
import AnalisisNutricional from './components/AnalisisNutricional/AnalisisNutricional'
import TablaNutricional from './components/TablaNutricional/TablaNutricional'
import FiltrosRestriccion from './components/FiltrosRestriccion/FiltrosRestriccion'

function NutricionPage() {
  const { user } = useAuth()
  const userId = user?.id ?? user?._id ?? user?.email ?? 'invitado'
  const { configuracion } = useConfiguracionNutricional()
  const [idReceta, setIdReceta] = useState(INFORMACION_NUTRICIONAL[0]?.idReceta)

  return (
    <section className={styles.module}>
      <h1>Nutrición y Perfiles</h1>
      <p>Configura preferencias alimentarias y consulta recomendaciones orientadas a bienestar.</p>

      <DiarioNutricional userId={userId} configuracion={configuracion} />

      <label className={styles.foodSelector} htmlFor="seleccionar-alimento">
        Alimento para consultar
        <select id="seleccionar-alimento" value={idReceta} onChange={(evento) => setIdReceta(Number(evento.target.value))}>
          {INFORMACION_NUTRICIONAL.map(({ idReceta: id, nombreReceta }) => <option key={id} value={id}>{nombreReceta}</option>)}
        </select>
      </label>
      <TablaNutricional idReceta={idReceta} onAgregar={(alimento) => window.dispatchEvent(new CustomEvent('nutricion:agregar-alimento', { detail: alimento }))} />
      <PerfilAlimentario />
      <AnalisisNutricional idReceta={idReceta} />
      <ConfiguracionNutricional />
      <FiltrosRestriccion />
    </section>
  )
}

export default NutricionPage
