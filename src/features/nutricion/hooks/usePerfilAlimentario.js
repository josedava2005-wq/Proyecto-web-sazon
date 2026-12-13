import { useEffect, useState } from 'react'
import { perfilAlimentarioService } from '../services/perfilAlimentarioService'

export function usePerfilAlimentario() {
  const [restricciones, setRestricciones] = useState([])
  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let vigente = true

    async function cargarPerfil() {
      try {
        const opciones = await perfilAlimentarioService.obtenerPerfilAlimentario()
        if (vigente) setRestricciones(opciones)
      } catch {
        if (vigente) setError('No se pudieron cargar tus preferencias.')
      } finally {
        if (vigente) setCargando(false)
      }
    }

    cargarPerfil()
    return () => {
      vigente = false
    }
  }, [])

  async function alternarRestriccion(nombre) {
    if (guardando) return

    const anteriores = restricciones
    const siguientes = anteriores.map((restriccion) =>
      restriccion.nombre === nombre ? { ...restriccion, activa: !restriccion.activa } : restriccion,
    )

    setGuardando(true)
    setError('')
    setRestricciones(siguientes)

    try {
      await perfilAlimentarioService.actualizarPerfilAlimentario(siguientes)
    } catch {
      setRestricciones(anteriores)
      setError('No se pudo guardar el cambio. Inténtalo de nuevo.')
    } finally {
      setGuardando(false)
    }
  }

  return { restricciones, cargando, guardando, error, alternarRestriccion }
}
