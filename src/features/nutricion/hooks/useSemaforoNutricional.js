import { useEffect, useState } from 'react'
import { PERFIL_ACTUALIZADO } from '../eventos/perfilEventos'
import { semaforoService } from '../services/semaforoService'

export function useSemaforoNutricional(idReceta) {
  const [semaforo, setSemaforo] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true
    let ultimaPeticion = 0

    async function recalcularSemaforo() {
      const numeroPeticion = ++ultimaPeticion
      const esVigente = () => activo && numeroPeticion === ultimaPeticion

      try {
        const resultado = await semaforoService.obtenerSemaforoPorPerfilActivo(idReceta)
        if (esVigente()) {
          setSemaforo(resultado)
          setError('')
        }
      } catch {
        if (esVigente()) setError('No se pudo calcular el semáforo nutricional.')
      } finally {
        if (esVigente()) setCargando(false)
      }
    }

    recalcularSemaforo()
    window.addEventListener(PERFIL_ACTUALIZADO, recalcularSemaforo)

    return () => {
      activo = false
      window.removeEventListener(PERFIL_ACTUALIZADO, recalcularSemaforo)
    }
  }, [idReceta])

  return { semaforo, cargando, error }
}