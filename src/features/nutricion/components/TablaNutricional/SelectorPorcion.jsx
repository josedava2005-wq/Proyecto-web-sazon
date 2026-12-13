import { PORCION_PERSONALIZADA } from '../../hooks/usePorcionNutricional'
import { GRAMOS_MAXIMOS, GRAMOS_MINIMOS } from '../../utils/formatoNutricional'
import styles from './TablaNutricional.module.css'

export default function SelectorPorcion({
  opciones = [],
  porcionId,
  textoGramos,
  errorGramos = '',
  onCambiarPorcion,
  onCambiarGramos,
}) {
  const todas = [...opciones, { id: PORCION_PERSONALIZADA, etiqueta: 'Personalizada' }]

  return (
    <div className={styles.selector}>
      <fieldset className={styles.porciones}>
        <legend>Ver valores para</legend>
        {todas.map(({ id, etiqueta, gramos }) => (
          <label key={id} className={styles.porcion}>
            <input
              type="radio"
              name="porcion-nutricional"
              value={id}
              checked={porcionId === id}
              onChange={() => onCambiarPorcion(id)}
            />
            <span className={styles.porcionTexto}>
              {etiqueta}
              <small>{gramos ? `${gramos} g` : 'Tú eliges'}</small>
            </span>
          </label>
        ))}
      </fieldset>

      {porcionId === PORCION_PERSONALIZADA && (
        <div className={styles.campoGramos}>
          <label htmlFor="gramos-porcion">Gramos por porción</label>
          <input
            id="gramos-porcion"
            type="number"
            inputMode="numeric"
            min={GRAMOS_MINIMOS}
            max={GRAMOS_MAXIMOS}
            value={textoGramos}
            onChange={(evento) => onCambiarGramos(evento.target.value)}
            aria-invalid={Boolean(errorGramos)}
            aria-describedby="ayuda-gramos-porcion"
          />
          <small id="ayuda-gramos-porcion" aria-live="polite" className={errorGramos ? styles.textoError : undefined}>
            {errorGramos || `Entre ${GRAMOS_MINIMOS} y ${GRAMOS_MAXIMOS} g.`}
          </small>
        </div>
      )}
    </div>
  )
}
