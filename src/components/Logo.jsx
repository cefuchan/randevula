import styles from './Logo.module.css'

export default function Logo({ size = 'md' }) {
  return (
    <div className={`${styles.logo} ${styles[size]}`}>
      <div className={styles.logoMain}>
        Rande<em>vula</em>
      </div>
      <div className={styles.logoSub}>creator by cefudigital</div>
    </div>
  )
}
