/**
 * Componente: Button
 * ------------------
 * Genera un botón moderno con estilos encapsulados y efecto hover.
 *
 * @param {Object} options
 * @param {string}  options.label     - Texto del botón              (por defecto: 'Aceptar')
 * @param {string}  options.icon      - Emoji/icono opcional          (por defecto: '')
 * @param {string}  options.variant   - 'primary' | 'outline' | 'ghost' | 'shimmer'
 * @param {string}  options.id        - ID HTML del botón             (por defecto: 'btn')
 * @param {boolean} options.disabled  - Deshabilitado                 (por defecto: false)
 * @returns {string} HTML del componente (incluye sus estilos en línea)
 */
export function createButton({
  label    = 'Aceptar',
  icon     = '',
  variant  = 'primary',
  id       = 'btn',
  disabled = false,
} = {}) {

  /* ── Estilos encapsulados ── */
  const styles = `
    <style id="btn-styles">
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&display=swap');

      .btn {
        --btn-primary:   #6366f1;
        --btn-secondary: #8b5cf6;
        --btn-dark:      #4f46e5;
        --btn-darker:    #7c3aed;
        --btn-shadow:    rgba(99, 102, 241, 0.40);
        --btn-shadow-hv: rgba(99, 102, 241, 0.60);

        display:         inline-flex;
        align-items:     center;
        gap:             0.5rem;
        padding:         0.75rem 2rem;
        border-radius:   50px;
        border:          none;
        font-family:     'Inter', system-ui, sans-serif;
        font-size:       1rem;
        font-weight:     600;
        letter-spacing:  0.03em;
        white-space:     nowrap;
        color:           #fff;
        background:      linear-gradient(135deg, var(--btn-primary), var(--btn-secondary));
        box-shadow:      0 4px 15px var(--btn-shadow);
        cursor:          pointer;
        user-select:     none;
        outline:         none;
        position:        relative;
        overflow:        hidden;
        transition:      transform .25s ease, box-shadow .25s ease,
                         background .25s ease, color .25s ease, border-color .25s ease;
      }

      .btn:hover {
        background:  linear-gradient(135deg, var(--btn-dark), var(--btn-darker));
        box-shadow:  0 8px 25px var(--btn-shadow-hv);
        transform:   translateY(-2px);
      }

      .btn:active {
        transform:  translateY(0);
        box-shadow: 0 3px 10px var(--btn-shadow);
      }

      .btn:focus-visible {
        outline:        3px solid var(--btn-primary);
        outline-offset: 3px;
      }

      .btn:disabled {
        opacity:    0.45;
        cursor:     not-allowed;
        box-shadow: none;
        transform:  none;
        background: #94a3b8;
      }

      /* Variante: outline */
      .btn--outline {
        background:   transparent;
        color:        var(--btn-primary);
        border:       2px solid var(--btn-primary);
        box-shadow:   none;
      }
      .btn--outline:hover {
        background:  var(--btn-primary);
        color:       #fff;
        box-shadow:  0 6px 20px var(--btn-shadow);
      }

      /* Variante: ghost */
      .btn--ghost {
        background: rgba(99, 102, 241, 0.10);
        color:      var(--btn-primary);
        box-shadow: none;
        border:     none;
      }
      .btn--ghost:hover {
        background: rgba(99, 102, 241, 0.22);
        box-shadow: none;
      }

      /* Variante: shimmer */
      .btn--shimmer::after {
        content:        '';
        position:       absolute;
        top:            -50%;
        left:           -65%;
        width:          45%;
        height:         200%;
        background:     rgba(255, 255, 255, 0.28);
        transform:      skewX(-20deg);
        transition:     left .55s ease;
        pointer-events: none;
      }
      .btn--shimmer:hover::after { left: 130%; }
    </style>
  `;

  /* Inyecta los estilos solo una vez en el documento */
  const injectStyles = `
    <script>
      (function() {
        if (!document.getElementById('btn-styles')) {
          document.head.insertAdjacentHTML('beforeend', \`${styles.replace(/`/g, '\\`')}\`);
        }
      })();
    </script>
  `;

  const variantClass = variant !== 'primary' ? ` btn--${variant}` : '';
  const disabledAttr = disabled ? ' disabled' : '';
  const iconHTML     = icon ? `<span class="btn__icon">${icon}</span>` : '';

  return `
    ${injectStyles}
    <button
      id="${id}"
      class="btn${variantClass}"
      ${disabledAttr}
    >
      ${iconHTML}
      <span class="btn__label">${label}</span>
    </button>
  `;
}
