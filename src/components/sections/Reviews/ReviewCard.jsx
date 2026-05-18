import styles from './reviewCard.module.css'

function ReviewCard({ patient, quote, rating }) {
  return (
    <div className={styles.card}>
      <div className={styles.stars}>
        {[1,2,3,4,5].map(n => (
          <span key={n} style={{ color: n <= (rating || 5) ? '#F59E0B' : '#E5E7EB' }}>★</span>
        ))}
      </div>
      <p className={styles.quote}>"{quote}"</p>
      <span className={styles.patient}>— {patient}</span>
    </div>
  )
}

export default ReviewCard