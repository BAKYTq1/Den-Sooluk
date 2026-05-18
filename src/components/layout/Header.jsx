import { useNavigate } from 'react-router-dom'
import Navbar from './Navbar'
import styles from './header.module.css'

function Header() {
  const navigate = useNavigate()

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="/" className={styles.brand}>
          <img src="/src/assets/logo.png" alt="logo" className={styles.logo} />
          Den Sooluk
        </a>
        <Navbar />
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={() => navigate('/booking')}
            style={{
              background: '#0E7C5A', color: 'white',
              border: 'none', borderRadius: 8,
              padding: '9px 20px', fontWeight: 600,
              fontSize: 14, cursor: 'pointer'
            }}
          >
            Записаться
          </button>
          <button
            onClick={() => navigate('/admin')}
            style={{
              background: 'transparent', color: '#6B7280',
              border: '1px solid #E5E7EB', borderRadius: 8,
              padding: '9px 14px', fontSize: 13,
              cursor: 'pointer'
            }}
          >
            ⚙
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header