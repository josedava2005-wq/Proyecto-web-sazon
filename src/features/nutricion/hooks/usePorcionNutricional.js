import { useState } from 'react'
import { tablaNutricionalService } from '../services/tablaNutricionalService'
import { validarGramos } from '../utils/formatoNutricional'

export const PORCION_PERSONALIZADA = 'personalizada'
const GRAMOS_INICIALES = 150

export function usePorcionNutricional(porcionBase, opciones) {
  const [guardada, setGuardada] = useState(() => tablaNutricionalService.leerPorcionGuardada())
  const [porcionId, setPorcionId] = useState(() => guardada?.porcionId ?? 'una')
  const [gramosPersonalizados, setGramosPersonalizados] = useState(() =>
    guardada?.porcionId === PORCION_PERSONALIZADA ? guardada.gramos : GRAMOS_INICIALES,
  )
  const [textoGramos, setTextoGramos] = useState(String(gramosPersonalizados))

  const esPersonalizada = porcionId === PORCION_PERSONALIZADA
  const opcion = opciones.find(({ id }) => id === porcionId)
  const gramos = esPersonalizada ? gramosPersonalizados : (opcion?.gramos ?? porcionBase.gramos)
  const errorGramos = esPersonalizada ? validarGramos(textoGramos) : ''
  const estaGuardada = guardada?.porcionId === porcionId && guardada?.gramos === gramos

  function cambiarGramos(texto) {
    setTextoGramos(texto)
    if (!validarGramos(texto)) setGramosPersonalizados(Number(texto))
  }

  function alternarGuardada() {
    if (estaGuardada) {
      tablaNutricionalService.quitarPorcion()
      setGuardada(null)
      return
    }
    setGuardada(tablaNutricionalService.guardarPorcion({ porcionId, gramos }))
  }

  return {
    porcionId,
    gramos,
    factor: gramos / porcionBase.gramos,
    textoGramos,
    errorGramos,
    estaGuardada,
    cambiarPorcion: setPorcionId,
    cambiarGramos,
    alternarGuardada,
  }
}
