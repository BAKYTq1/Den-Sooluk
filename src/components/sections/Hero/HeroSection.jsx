import { useNavigate } from 'react-router-dom'
import Button from '../../ui/Button'
import styles from './hero.module.css'

function HeroSection() {
  const navigate = useNavigate()

  return (
    <section id="hero" className={styles.hero}>
      <div className={`container ${styles.layout}`}>
        <div>
          <div style={{
            display: 'inline-block', background: '#E8F8F3',
            border: '1px solid #A7F3D0', color: '#065F46',
            padding: '6px 14px', borderRadius: 20,
            fontSize: 13, fontWeight: 600, marginBottom: 20
          }}>
            ✓ Надёжная медицинская помощь с 2010 года
          </div>

          <h1 className={styles.title}>
            Надежный уход за <span>здоровьем семьи</span>
          </h1>

          <p className={styles.subtitle}>
            «Ден Соолук» объединяет квалифицированных врачей, современную диагностику
            и ориентированное на пациента обслуживание, чтобы каждый день заботиться
            о здоровье вашей семьи.
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
            <Button onClick={() => navigate('/booking')}>
              📅 Записаться на приём
            </Button>
            <button
              onClick={() => navigate('/doctors')}
              style={{
                background: 'transparent', border: '1.5px solid #0E7C5A',
                color: '#0E7C5A', padding: '10px 22px', borderRadius: 8,
                fontSize: 14, fontWeight: 600, cursor: 'pointer'
              }}
            >
              Наши врачи →
            </button>
          </div>

          <div style={{ display: 'flex', gap: 36, marginTop: 40 }}>
            {[
              { n: '15+', l: 'Лет опыта' },
              { n: '30+', l: 'Врачей' },
              { n: '5000+', l: 'Пациентов' },
            ].map(s => (
              <div key={s.l}>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#0E7C5A' }}>{s.n}</div>
                <div style={{ fontSize: 13, color: '#6B7280' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.card}>
          <h3>Работаем ежедневно</h3>
          <p>Пн. – Сб.: 08:00 – 20:00</p>
          <p>Воскресенье: дежурная служба</p>
          <hr style={{ margin: '16px 0', border: 'none', borderTop: '1px solid #E5E7EB' }} />
          <p style={{ fontSize: 14, color: '#374151' }}>📍 г. Бишкек, ул. Манаса 45</p>
          <p style={{ fontSize: 14, color: '#374151' }}>📞 +996 312 000 000</p>
          <button
            onClick={() => navigate('/booking')}
            style={{
              marginTop: 16, width: '100%', background: '#0E7C5A',
              color: 'white', border: 'none', borderRadius: 8,
              padding: '11px', fontWeight: 600, fontSize: 14, cursor: 'pointer'
            }}
          >
            Записаться онлайн
          </button>
        </div>
      </div>
    </section>
  )
}

export default HeroSection