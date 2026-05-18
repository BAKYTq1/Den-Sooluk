import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'
import AdminDoctors from '../components/admin/AdminDoctors'
import AdminAppointments from '../components/admin/AdminAppointments'
import AdminReviews from '../components/admin/AdminReviews'
import AdminServices from '../components/admin/AdminServices'

const TABS = [
  { key: 'appointments', label: '📋 Записи' },
  { key: 'doctors',      label: '👨‍⚕️ Врачи' },
  { key: 'services',     label: '🏥 Услуги' },
  { key: 'reviews',      label: '⭐ Отзывы' },
]

function AdminPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState('appointments')

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 20px 60px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#111827' }}>Админ панель</h1>
          <p style={{ fontSize: 14, color: '#6B7280', marginTop: 2 }}>{user?.email}</p>
        </div>
        <button
          onClick={handleLogout}
          style={{ background: '#FEE2E2', color: '#DC2626', border: 'none', borderRadius: 8, padding: '10px 20px', fontWeight: 600, cursor: 'pointer' }}
        >
          Выйти
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, background: '#F3F4F6', borderRadius: 10, padding: 4, marginBottom: 28 }}>
        {TABS.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            flex: 1, padding: '10px 8px', borderRadius: 8, border: 'none', cursor: 'pointer',
            background: tab === t.key ? 'white' : 'transparent',
            color: tab === t.key ? '#0E7C5A' : '#6B7280',
            fontWeight: tab === t.key ? 700 : 500,
            fontSize: 14, boxShadow: tab === t.key ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
            transition: 'all 0.15s'
          }}>{t.label}</button>
        ))}
      </div>

      {tab === 'appointments' && <AdminAppointments />}
      {tab === 'doctors'      && <AdminDoctors />}
      {tab === 'services'     && <AdminServices />}
      {tab === 'reviews'      && <AdminReviews />}
    </div>
  )
}

export default AdminPage