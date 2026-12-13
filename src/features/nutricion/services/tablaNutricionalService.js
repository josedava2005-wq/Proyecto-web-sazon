import { INFORMACION_NUTRICIONAL, MICRONUTRIENTES, NUTRIENTES } from '../data/tablaNutricionalSeed'

const CLAVE_PORCION = 'sazon.nutricion.porcion'

const OPCIONES_PORCION = [
  { id: 'media', etiqueta: '½ porción', factor: 0.5 },
  { id: 'una', etiqueta: '1 porción', factor: 1 },
  { id: 'doble', etiqueta: '2 porciones', factor: 2 },
]

function calcularOpciones(gramosBase) {
  return OPCIONES_PORCION.map(({ id, etiqueta, factor }) => ({ id, etiqueta, gramos: gramosBase * factor }))
}

function combinarValores(nutrientes, valores) {
  return nutrientes.map((nutriente) => ({ ...nutriente, valor: valores[nutriente.id] ?? null }))
}

function construirTabla({ id, nombreReceta, porcion, energia, valores, alergenos }) {
  return {
    id,
    nombreReceta,
    porcion: { ...porcion },
    opcionesPorcion: calcularOpciones(porcion.gramos),
    energia: { valor: energia, unidad: 'kcal', valorDiario: null },
    nutrientes: combinarValores(NUTRIENTES, valores),
    micronutrientes: combinarValores(MICRONUTRIENTES, valores),
    alergenos: [...alergenos],
  }
}

export const tablaNutricionalService = {
  async obtenerNutricionPorReceta(idReceta) {
    const informacion = INFORMACION_NUTRICIONAL.find((item) => item.idReceta === idReceta)
    return informacion ? construirTabla(informacion) : null
  },

  leerPorcionGuardada() {
    try {
      const porcion = JSON.parse(sessionStorage.getItem(CLAVE_PORCION))
      const esValida = typeof porcion?.porcionId === 'string' && Number.isInteger(porcion.gramos) && porcion.gramos > 0
      return esValida ? porcion : null
    } catch {
      return null
    }
  },

  guardarPorcion(porcion) {
    sessionStorage.setItem(CLAVE_PORCION, JSON.stringify(porcion))
    return porcion
  },

  quitarPorcion() {
    sessionStorage.removeItem(CLAVE_PORCION)
  },
}
