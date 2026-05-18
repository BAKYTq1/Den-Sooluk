import { useNavigate } from 'react-router-dom'
import styles from './serviceCard.module.css'

const ICONS = {
  'Общие консультации': '🩺',
  'Лабораторные исследования и диагностика': '🔬',
  'Поддержка в области кардиологии': '❤️',
  'Реабилитация': '🏃',
}

function ServiceCard({ title, description, price, duration, category }) {
  const navigate = useNavigate()
  const icon = ICONS[title] || '🏥'

  return (
    <article className={styles.card}>
      <div className={styles.icon}>{icon}</div>
      {category && <span className={styles.category}>{category}</span>}
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <div className={styles.footer}>
        <div className={styles.meta}>
          {price && <span className={styles.price}>{price} сом</span>}
          {duration && <span className={styles.duration}>{duration} мин</span>}
        </div>
        <button className={styles.btn} onClick={() => navigate('/booking')}>
          Записаться
        </button>
      </div>
    </article>
  )
}

export default ServiceCard