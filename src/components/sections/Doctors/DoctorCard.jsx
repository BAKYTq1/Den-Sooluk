import { useNavigate } from 'react-router-dom'
import styles from './doctorCard.module.css'

const SCHEDULE_LABELS = { 'Дш':'Пн','Шш':'Вт','Шр':'Ср','Бш':'Чт','Жм':'Пт','Иш':'Сб','Жк':'Вс' }

function DoctorCard({ id, name, specialty, experience, rating, price, available, workStart, workEnd, schedule }) {
  const navigate = useNavigate()
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

  return (
    <div className={styles.card} onClick={() => navigate(`/doctors/${id}`)} style={{ cursor:'pointer' }}>
      <div className={styles.avatar}>{initials}</div>
      <h3 className={styles.name}>{name}</h3>
      <span className={styles.specialty}>{specialty}</span>
      <span className={styles.experience}>{experience} лет опыта</span>

      <div className={styles.meta}>
        {rating && <span className={styles.rating}>⭐ {rating}</span>}
        {price  && <span className={styles.price}>{price} сом</span>}
      </div>

      {schedule?.length > 0 && (
        <div className={styles.schedule}>
          {schedule.map(d => (
            <span key={d} className={styles.day}>{SCHEDULE_LABELS[d] || d}</span>
          ))}
        </div>
      )}

      {(workStart && workEnd) && (
        <div className={styles.hours}>🕐 {workStart} – {workEnd}</div>
      )}

      <span className={available ? styles.available : styles.unavailable}>
        {available ? '● Доступен' : '● Недоступен'}
      </span>

      <button
        className={styles.btn}
        onClick={e => { e.stopPropagation(); navigate(`/doctors/${id}`) }}
      >
        Подробнее →
      </button>
    </div>
  )
}

export default DoctorCard