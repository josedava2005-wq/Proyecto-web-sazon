import styles from './SemaforoNutricional.module.css'

const CLASES_POR_ESTADO = {
  ok: ['nutricion-semaforo-ok'],
  moderado: ['nutricion-semaforo-alerta', 'nutricion-semaforo-moderado'],
  alto: ['nutricion-semaforo-alerta', 'nutricion-semaforo-alto'],
}

const ETIQUETA_POR_ESTADO = {
  ok: 'Dentro de tu meta',
  moderado: 'Nivel moderado',
  alto: 'Nivel alto',
}

function obtenerClases(estado) {
  return CLASES_POR_ESTADO[estado].map((clase) => styles[clase]).join(' ')
}

export default function SemaforoNutricional({ indicadores = [] }) {
  return (
    <ul className={styles['nutricion-semaforo-lista']} role="list" aria-label="Semáforo de aportes nutricionales">
      {indicadores.map(({ clave, nombre, valor, unidad, meta, estado }) => (
        <li key={clave} className={`${styles['nutricion-semaforo-item']} ${obtenerClases(estado)}`}>
          <span className={styles['nutricion-semaforo-luz']} aria-hidden="true" />
          <div className={styles['nutricion-semaforo-detalle']}>
            <strong>{nombre}</strong>
            <span>
              {valor} {unidad} de {meta} {unidad} por comida
            </span>
          </div>
          <span className={styles['nutricion-semaforo-estado']}>{ETIQUETA_POR_ESTADO[estado]}</span>
        </li>
      ))}
    </ul>
  )
}