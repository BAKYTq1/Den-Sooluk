import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

function PrivateRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) return (
    <div style={{ display:'flex', justifyContent:'center', alignItems:'center', height:'60vh', fontSize:16, color:'#6B7280' }}>
      Жүктөлүүдө...
    </div>
  )

  return user ? children : <Navigate to="/admin/login" replace />
}

export default PrivateRoute