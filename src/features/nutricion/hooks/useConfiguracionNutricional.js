import { useEffect, useState } from 'react'
import { configuracionNutricionalService } from '../services/configuracionNutricionalService'
import { useAuth } from '@/core/context/useAuth'

export function useConfiguracionNutricional() {
  const { user } = useAuth()
  const userId = user?.id ?? user?._id ?? user?.email ?? 'invitado'
  const [configuracion, setConfiguracion] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [mensaje, setMensaje] = useState('')

  useEffect(() => {
    let vigente = true

    function alActualizar(evento) {
      if (evento.detail?.userId === userId) setConfiguracion(evento.detail.configuracion)
    }
    window.addEventListener('nutricion:configuracion-actualizada', alActualizar)

    async function cargarConfiguracion() {
      try {
        const guardada = await configuracionNutricionalService.obtenerConfiguracion(userId)
        if (vigente) setConfiguracion(guardada)
      } catch {
        if (vigente) setMensaje('No se pudo cargar la configuración guardada.')
      } finally {
        if (vigente) setCargando(false)
      }
    }

    cargarConfiguracion()
    return () => {
      vigente = false
      window.removeEventListener('nutricion:configuracion-actualizada', alActualizar)
    }
  }, [userId])

  async function guardarConfiguracion(nuevaConfiguracion) {
    if (guardando) return

    setGuardando(true)
    setMensaje('')
    try {
      await configuracionNutricionalService.guardarConfiguracion(nuevaConfiguracion, userId)
      setConfiguracion(nuevaConfiguracion)
      setMensaje('Configuración nutricional guardada.')
    } catch {
      setMensaje('No se pudo guardar la configuración. Inténtalo de nuevo.')
    } finally {
      setGuardando(false)
    }
  }

  return { configuracion, cargando, guardando, mensaje, guardarConfiguracion }
}
