const CLAVE_CONFIGURACION = 'sazon.nutricion.configuracion'

function claveConfiguracion(userId) {
  return `${CLAVE_CONFIGURACION}.${encodeURIComponent(userId || 'invitado')}`
}

export const configuracionNutricionalService = {
  async obtenerConfiguracion(userId) {
    const guardada = localStorage.getItem(claveConfiguracion(userId))
    return guardada === null ? null : JSON.parse(guardada)
  },

  async guardarConfiguracion(configuracion, userId) {
    localStorage.setItem(claveConfiguracion(userId), JSON.stringify(configuracion))
    window.dispatchEvent(new CustomEvent('nutricion:configuracion-actualizada', { detail: { userId, configuracion } }))
  },
}
