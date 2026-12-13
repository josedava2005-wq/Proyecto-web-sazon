import { useEffect, useState } from 'react'
import { tablaNutricionalService } from '../services/tablaNutricionalService'

export function useTablaNutricional(idReceta) {
  const [tabla, setTabla] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    let vigente = true

    async function cargarTabla() {
      try {
        const respuesta = await tablaNutricionalService.obtenerNutricionPorReceta(idReceta)
        if (vigente) setTabla(respuesta)
      } catch {
        if (vigente) setError('No se pudo cargar la información nutricional.')
      } finally {
        if (vigente) setCargando(false)
      }
    }

    cargarTabla()
    return () => {
      vigente = false
    }
  }, [idReceta, intento])

  function reintentar() {
    setError('')
    setCargando(true)
    setIntento((valor) => valor + 1)
  }

  return { tabla, cargando, error, reintentar }
}
