export const PERFIL_ACTUALIZADO = 'nutricion:perfil-actualizado'

export function notificarPerfilActualizado() {
  window.dispatchEvent(new CustomEvent(PERFIL_ACTUALIZADO))
}