const CLAVE_DIARIO = 'sazon.nutricion.diario'

function claveUsuario(userId, fecha) {
  return `${CLAVE_DIARIO}.${encodeURIComponent(userId || 'invitado')}.${fecha}`
}

function leer(userId, fecha) {
  try {
    const datos = JSON.parse(localStorage.getItem(claveUsuario(userId, fecha)) || '[]')
    return Array.isArray(datos) ? datos : []
  } catch {
    return []
  }
}

function guardar(userId, fecha, registros) {
  localStorage.setItem(claveUsuario(userId, fecha), JSON.stringify(registros))
  return registros
}

export const diarioNutricionalService = {
  obtenerRegistros(userId, fecha) {
    return leer(userId, fecha)
  },

  agregar(userId, fecha, alimento) {
    const registros = leer(userId, fecha)
    const id = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`
    const registro = { ...alimento, id, fecha, userId: userId || 'invitado' }
    guardar(userId, fecha, [...registros, registro])
    return registro
  },

  actualizar(userId, fecha, id, cambios) {
    return guardar(userId, fecha, leer(userId, fecha).map((registro) =>
      registro.id === id ? { ...registro, ...cambios } : registro,
    ))
  },

  eliminar(userId, fecha, id) {
    return guardar(userId, fecha, leer(userId, fecha).filter((registro) => registro.id !== id))
  },
}
