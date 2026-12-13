import { RECETAS_FILTRO } from '../data/recetasFiltroSeed'

export const recetasFiltroService = {
  async obtenerRecetasPorRestricciones(restricciones) {
    return RECETAS_FILTRO.filter((receta) =>
      restricciones.every((restriccion) => receta.restricciones.includes(restriccion)),
    )
  },
}
