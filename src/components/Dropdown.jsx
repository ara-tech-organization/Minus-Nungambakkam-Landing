import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

/*
 * Themed replacement for <select>. Follows the ARIA "select-only combobox" pattern:
 * focus stays on the trigger, arrow keys / Home / End / typing move the highlight,
 * Enter or Space picks, Escape closes. Opens upward when there is no room below.
 */
export function Dropdown({ label, icon: Icon, options, value, onChange, placeholder, error }) {
  const id = useId()
  const root = useRef(null)
  const list = useRef(null)
  const typed = useRef({ text: '', at: 0 })
  const [open, setOpen] = useState(false)
  const [up, setUp] = useState(false)
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (!open) return
    const onOutside = (e) => {
      if (!root.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onOutside)
    return () => document.removeEventListener('pointerdown', onOutside)
  }, [open])

  const highlight = (i) => {
    setActive(i)
    // Scroll only the list itself, never the page.
    const el = list.current
    const item = el?.children[i]
    if (!item) return
    if (item.offsetTop < el.scrollTop) el.scrollTop = item.offsetTop - 8
    else if (item.offsetTop + item.offsetHeight > el.scrollTop + el.clientHeight)
      el.scrollTop = item.offsetTop + item.offsetHeight - el.clientHeight + 8
  }

  const show = () => {
    const box = root.current.getBoundingClientRect()
    const bottomBar = window.matchMedia('(max-width: 767px)').matches ? 80 : 12
    const below = window.innerHeight - box.bottom - bottomBar
    const need = list.current.offsetHeight + 8
    setUp(below < need && box.top - 80 > below)
    highlight(Math.max(0, options.indexOf(value)))
    setOpen(true)
  }

  const pick = (i) => {
    onChange(options[i])
    setOpen(false)
  }

  const onKeyDown = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    const last = options.length - 1
    const now = Date.now()
    const typing = now - typed.current.at < 600 && typed.current.text !== ''

    if (e.key === 'Escape' && open) {
      e.preventDefault()
      setOpen(false)
    } else if (e.key === 'Tab') {
      setOpen(false)
    } else if (e.key === 'Enter' || (e.key === ' ' && !typing)) {
      e.preventDefault()
      if (open) pick(active)
      else show()
    } else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
      e.preventDefault()
      if (!open) return show()
      const to = { ArrowDown: Math.min(active + 1, last), ArrowUp: Math.max(active - 1, 0), Home: 0, End: last }
      highlight(to[e.key])
    } else if (e.key.length === 1) {
      e.preventDefault()
      typed.current = { text: (typing ? typed.current.text : '') + e.key.toLowerCase(), at: now }
      const match = options.findIndex((o) => o.toLowerCase().startsWith(typed.current.text))
      if (!open) show()
      if (match >= 0) highlight(match)
    }
  }

  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <span className="field-label" id={`${id}-label`}>
        {label}
      </span>
      <div className={`dropdown ${open ? 'is-open' : ''} ${up ? 'is-up' : ''}`} ref={root}>
        <button
          type="button"
          role="combobox"
          className="field-box dropdown-trigger"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-labelledby={`${id}-label ${id}-value`}
          aria-activedescendant={open ? `${id}-${active}` : undefined}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onClick={() => (open ? setOpen(false) : show())}
          onKeyDown={onKeyDown}
        >
          {Icon && <Icon size={18} />}
          <span id={`${id}-value`} className={`dropdown-value ${value ? '' : 'is-placeholder'}`}>
            {value || placeholder}
          </span>
          <ChevronDown size={18} className="dropdown-caret" />
        </button>

        <ul className="dropdown-list" id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} ref={list}>
          {options.map((o, i) => (
            <li
              key={o}
              id={`${id}-${i}`}
              role="option"
              aria-selected={o === value}
              className={`dropdown-option ${i === active ? 'is-active' : ''}`}
              onPointerMove={() => i !== active && setActive(i)}
              onMouseDown={(e) => e.preventDefault()} // keep focus on the trigger
              onClick={() => pick(i)}
            >
              {o}
              <Check size={17} strokeWidth={2.4} />
            </li>
          ))}
        </ul>
      </div>
      {error && (
        <span className="field-error" id={`${id}-error`}>
          {error}
        </span>
      )}
    </div>
  )
}
