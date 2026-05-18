import { useNavigate } from 'react-router-dom'
import styles from './footer.module.css'

function Footer() {
  const year = new Date().getFullYear()
  const navigate = useNavigate()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>✚</span>
            <span className={styles.logoText}>Den Sooluk</span>
          </div>
          <p className={styles.tagline}>
            Надёжная медицинская помощь для всей семьи с 2010 года
          </p>
          <div className={styles.contacts}>
            <span>📍 пр. Чуй, 10, Бишкек</span>
            <span>📞 +996 709 999 999</span>
            <span>✉️ info@densooluk.kg</span>
          </div>
        </div>

        <div className={styles.links}>
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Навигация</h4>
            <button onClick={() => navigate('/')}>Главная</button>
            <button onClick={() => navigate('/doctors')}>Врачи</button>
            <button onClick={() => navigate('/services')}>Услуги</button>
            <button onClick={() => navigate('/reviews')}>Отзывы</button>
          </div>
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Услуги</h4>
            <span>Консультации</span>
            <span>Диагностика</span>
            <span>Кардиология</span>
            <span>Реабилитация</span>
          </div>
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Режим работы</h4>
            <span>Пн – Сб: 08:00 – 20:00</span>
            <span>Воскресенье: дежурная служба</span>
            <button
              onClick={() => navigate('/booking')}
              className={styles.bookBtn}
            >
              Записаться онлайн
            </button>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <span>© {year} Медицинский центр «Ден Соолук». Все права защищены.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer