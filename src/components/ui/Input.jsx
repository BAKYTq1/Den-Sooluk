import styles from './input.module.css'

function Input({ value, onChange, placeholder, type = 'text', id, name }) {
  return (
    <input
      id={id}
      name={name}
      className={styles.field}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      type={type}
    />
  )
}

export default Input
