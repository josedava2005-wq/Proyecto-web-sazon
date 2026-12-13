import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { diarioNutricionalService } from '../services/diarioNutricionalService.js'
import { calcularTotales, escalarAlimento } from './calculosDiario.js'

const almacenamientoAnterior = globalThis.localStorage

afterEach(() => {
  if (almacenamientoAnterior === undefined) delete globalThis.localStorage
  else globalThis.localStorage = almacenamientoAnterior
})

function simularAlmacenamiento() {
  const valores = new Map()
  globalThis.localStorage = {
    getItem: (clave) => valores.get(clave) ?? null,
    setItem: (clave, valor) => valores.set(clave, String(valor)),
    removeItem: (clave) => valores.delete(clave),
  }
}

test('escala energía y todos los nutrientes según los gramos y conserva valores desconocidos', () => {
  const base = {
    gramosBase: 175,
    energiaBase: 239,
    nutrientesBase: [
      { id: 'proteinas', valorBase: 10 },
      { id: 'azucares', valorBase: null },
    ],
  }
  assert.deepEqual(escalarAlimento(base, 350), {
    gramos: 350,
    energia: 478,
    nutrientes: [
      { id: 'proteinas', valorBase: 10, valor: 20 },
      { id: 'azucares', valorBase: null, valor: null },
    ],
  })
  assert.equal(escalarAlimento(base, 0), null)
  assert.equal(escalarAlimento(base, 10001), null)
})

test('calcula totales diarios sin convertir nutrientes desconocidos en ceros atribuidos', () => {
  const totales = calcularTotales([
    { energia: 200, nutrientes: [{ id: 'proteinas', valor: 10 }, { id: 'sodio', valor: null }] },
    { energia: 100, nutrientes: [{ id: 'proteinas', valor: 5 }] },
  ])
  assert.equal(totales.energia, 300)
  assert.equal(totales.proteinas, 15)
  assert.equal(totales.sodio, undefined)
})

test('persiste por usuario y fecha, actualiza y elimina registros individuales', () => {
  simularAlmacenamiento()
  const registro = diarioNutricionalService.agregar('u-1', '2026-12-12', { nombre: 'Arroz', gramos: 100 })
  assert.equal(diarioNutricionalService.obtenerRegistros('u-1', '2026-12-12').length, 1)
  assert.equal(diarioNutricionalService.obtenerRegistros('u-2', '2026-12-12').length, 0)
  diarioNutricionalService.actualizar('u-1', '2026-12-12', registro.id, { gramos: 200 })
  assert.equal(diarioNutricionalService.obtenerRegistros('u-1', '2026-12-12')[0].gramos, 200)
  diarioNutricionalService.eliminar('u-1', '2026-12-12', registro.id)
  assert.deepEqual(diarioNutricionalService.obtenerRegistros('u-1', '2026-12-12'), [])
})
