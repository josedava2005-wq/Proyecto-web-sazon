import { useEffect, useState } from 'react'
import { perfilAlimentarioService } from '../services/perfilAlimentarioService'
import { recetasFiltroService } from '../services/recetasFiltroService'

export function useRecetasFiltradas(activos) {
  const [recetas, setRecetas] = useState([])
  const [perfil, setPerfil] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let vigente = true

    async function cargarRecetas() {
      try {
        const resultado = await recetasFiltroService.obtenerRecetasPorRestricciones(activos)
        const restriccionesPerfil = await perfilAlimentarioService.obtenerPerfilAlimentario()
        if (vigente) {
          setRecetas(resultado)
          setPerfil(restriccionesPerfil.filter((item) => item.activa))
          setError('')
        }
      } catch {
        if (vigente) setError('No se pudieron cargar las recetas.')
      } finally {
        if (vigente) setCargando(false)
      }
    }

    cargarRecetas()
    return () => {
      vigente = false
    }
  }, [activos])

  return { recetas, perfil, cargando, error }
}
