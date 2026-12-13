export const COMIDAS = [
  { id: 'desayuno', nombre: 'Desayuno' },
  { id: 'almuerzo', nombre: 'Almuerzo' },
  { id: 'cena', nombre: 'Cena' },
  { id: 'meriendas', nombre: 'Meriendas' },
]

export function calcularTotales(registros) {
  return registros.reduce((totales, registro) => {
    totales.energia += Number(registro.energia) || 0
    for (const nutriente of registro.nutrientes || []) {
      if (nutriente.valor !== null && Number.isFinite(Number(nutriente.valor))) {
        totales[nutriente.id] = (totales[nutriente.id] || 0) + Number(nutriente.valor)
      }
    }
    return totales
  }, { energia: 0 })
}

export function nutrienteDe(registro, id) {
  return registro.nutrientes?.find((nutriente) => nutriente.id === id)?.valor ?? 0
}

export function escalarAlimento(registro, gramos) {
  const cantidad = Number(gramos)
  if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 10000 || !(registro.gramosBase > 0)) return null
  const factor = cantidad / registro.gramosBase
  return {
    gramos: cantidad,
    energia: registro.energiaBase * factor,
    nutrientes: registro.nutrientesBase.map((nutriente) => ({
      ...nutriente,
      valor: nutriente.valorBase === null ? null : nutriente.valorBase * factor,
    })),
  }
}
