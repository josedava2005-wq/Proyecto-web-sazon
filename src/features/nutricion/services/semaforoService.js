import { RECETAS_NUTRICION } from '../data/semaforoSeed'
import { perfilAlimentarioService } from './perfilAlimentarioService'

const FACTOR_NIVEL_MODERADO = 0.7
const RESTRICCION_BAJO_SODIO = 'Bajo en sodio'
const META_SODIO_BASE = 800
const META_SODIO_REDUCIDO = 400
const META_GRASA_TOTAL = 25

const NUTRIENTES_CRITICOS = [
  {
    clave: 'sodio',
    nombre: 'Sodio',
    unidad: 'mg',
    sugerencia: 'reemplazar la Ranchera por su versión reducida en sodio',
  },
  {
    clave: 'grasaTotal',
    nombre: 'Grasa total',
    unidad: 'g',
    sugerencia: 'elegir una preparación con menos grasa o reducir la porción',
  },
]

function calcularMetas(restriccionesActivas) {
  const requiereSodioReducido = restriccionesActivas.includes(RESTRICCION_BAJO_SODIO)
  return {
    sodio: requiereSodioReducido ? META_SODIO_REDUCIDO : META_SODIO_BASE,
    grasaTotal: META_GRASA_TOTAL,
  }
}

function calcularEstado(valor, meta) {
  if (valor > meta) return 'alto'
  if (valor >= meta * FACTOR_NIVEL_MODERADO) return 'moderado'
  return 'ok'
}

function construirIndicadores(receta, metas) {
  return NUTRIENTES_CRITICOS.map(({ clave, nombre, unidad, sugerencia }) => ({
    clave,
    nombre,
    unidad,
    sugerencia,
    valor: receta[clave],
    meta: metas[clave],
    estado: calcularEstado(receta[clave], metas[clave]),
  }))
}

function construirAvisos(indicadores) {
  return indicadores
    .filter(({ estado }) => estado === 'alto')
    .map(({ clave, nombre, sugerencia }) => ({
      clave,
      mensaje: `Esta receta supera tu meta de ${nombre.toLowerCase()} por comida.`,
      sugerencia,
    }))
}

async function obtenerSemaforoPorReceta(idReceta, restriccionesActivas = []) {
  const receta = RECETAS_NUTRICION.find((item) => item.idReceta === idReceta)
  if (!receta) return null

  const indicadores = construirIndicadores(receta, calcularMetas(restriccionesActivas))
  return {
    nombreReceta: receta.nombreReceta,
    indicadores,
    avisos: construirAvisos(indicadores),
  }
}

async function obtenerSemaforoPorPerfilActivo(idReceta) {
  const perfil = await perfilAlimentarioService.obtenerPerfilAlimentario()
  const restriccionesActivas = perfil.filter(({ activa }) => activa).map(({ nombre }) => nombre)
  return obtenerSemaforoPorReceta(idReceta, restriccionesActivas)
}

export const semaforoService = { obtenerSemaforoPorReceta, obtenerSemaforoPorPerfilActivo }