import { notificarPerfilActualizado } from "../eventos/perfilEventos";

const CLAVE_PERFIL = "sazon.nutricion.preferencias";

const restriccionesIniciales = [
  { nombre: "Sin lactosa", activa: true },
  { nombre: "Vegetariano", activa: false },
  { nombre: "Bajo en sodio", activa: true },
  { nombre: "Sin gluten", activa: false },
];

export const perfilAlimentarioService = {
  async obtenerPerfilAlimentario() {
    const guardadas = sessionStorage.getItem(CLAVE_PERFIL);
    return guardadas === null ? restriccionesIniciales : JSON.parse(guardadas);
  },

  async actualizarPerfilAlimentario(restricciones) {
    sessionStorage.setItem(CLAVE_PERFIL, JSON.stringify(restricciones));
    notificarPerfilActualizado();
  },
};
