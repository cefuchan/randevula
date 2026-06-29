import styles from './Input.module.css'

export default function Input({
  label,
  id,
  error,
  hint,
  icon,
  ...props
}) {
  return (
    <div className={styles.field}>
      {label && <label htmlFor={id} className={styles.label}>{label}</label>}
      <div className={styles.inputWrap}>
        {icon && <span className={styles.inputIcon}>{icon}</span>}
        <input
          id={id}
          className={[styles.input, icon ? styles.withIcon : '', error ? styles.hasError : ''].join(' ')}
          {...props}
        />
      </div>
      {error && <p className={styles.error}><i className="ti ti-alert-circle" /> {error}</p>}
      {hint && !error && <p className={styles.hint}>{hint}</p>}
    </div>
  )
}
