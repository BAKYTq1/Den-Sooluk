import { NavLink } from 'react-router-dom'
import styles from './navbar.module.css'

const links = [
  { label: 'Главная',  to: '/' },
  { label: 'Врачи',    to: '/doctors' },
  { label: 'Услуги',   to: '/services' },
  { label: 'Отзывы',   to: '/reviews' },
  { label: 'Запись',   to: '/booking' },
]

function Navbar() {
  return (
    <nav aria-label="Main navigation">
      <ul className={styles.list}>
        {links.map((link) => (
          <li key={link.to}>
            <NavLink
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
              to={link.to}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar