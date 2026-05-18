import styles from './button.module.css'

function Button({ children, variant = 'primary', onClick, type = 'button' }) {
  const variantClass = styles[variant] || styles.primary

  return (
    <button className={`${styles.button} ${variantClass}`} onClick={onClick} type={type}>
      {children}
    </button>
  )
}

export default Button
