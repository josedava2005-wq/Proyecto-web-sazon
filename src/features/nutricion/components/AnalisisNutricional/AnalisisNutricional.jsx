import { useSemaforoNutricional } from '../../hooks/useSemaforoNutricional'
import SemaforoNutricional from '../SemaforoNutricional/SemaforoNutricional'
import styles from './AnalisisNutricional.module.css'
import AvisosNutricionales from '../AvisosNutricionales/AvisosNutricionales'

export default function AnalisisNutricional({ idReceta = 1 }) {
  const { semaforo, cargando, error } = useSemaforoNutricional(idReceta)

  if (cargando) return <p role="status">Calculando análisis nutricional…</p>
  if (error) return <p role="alert">{error}</p>
  if (!semaforo) return <p>No hay información nutricional para esta receta.</p>

  return (
    <section className={styles['nutricion-analisis']} aria-labelledby="titulo-analisis-nutricional">
      <h2 id="titulo-analisis-nutricional">Análisis nutricional: {semaforo.nombreReceta}</h2>
      <SemaforoNutricional indicadores={semaforo.indicadores} />
      <AvisosNutricionales avisos={semaforo.avisos} />
    </section>
  )
}