import { useState, useEffect } from 'react'
import { servicesService } from '../services/servicesService'
import SectionTitle from '../components/ui/SectionTitle'

export default function ServicesPage() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    servicesService.getAll().then(setServices).finally(() => setLoading(false))
  }, [])

  return (
    <div style={{ maxWidth:1100, margin:'0 auto', padding:'40px 20px 60px' }}>
      <SectionTitle title="Наши услуги" subtitle="Полный спектр медицинских услуг для вашего здоровья" />

      {loading ? (
        <div style={{ textAlign:'center', padding:60, color:'#6B7280' }}>Загрузка...</div>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:20 }}>
          {services.map(s => (
            <div key={s.id} style={{ background:'white', border:'1px solid #E5E7EB', borderRadius:16, padding:24 }}>
              <div style={{ fontSize:13, fontWeight:600, color:'#0E7C5A', marginBottom:8, textTransform:'uppercase', letterSpacing:1 }}>
                {s.category}
              </div>
              <h3 style={{ fontSize:17, fontWeight:700, color:'#111827', marginBottom:8 }}>{s.name}</h3>
              <p style={{ fontSize:14, color:'#6B7280', lineHeight:1.6, marginBottom:16 }}>{s.description}</p>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontSize:18, fontWeight:800, color:'#0E7C5A' }}>{s.price} сом</span>
                <span style={{ fontSize:13, color:'#9CA3AF' }}>{s.duration} мин</span>
              </div>
            </div>
          ))}
          {services.length === 0 && (
            <div style={{ gridColumn:'1/-1', textAlign:'center', padding:60, color:'#9CA3AF' }}>
              Услуги не добавлены
            </div>
          )}
        </div>
      )}
    </div>
  )
}