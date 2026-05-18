import { useDoctors } from '../hooks/useDoctors'
import DoctorCard from '../components/sections/Doctors/DoctorCard'
import SectionTitle from '../components/ui/SectionTitle'
import { useState } from 'react'

const SPECS = ['Все','Терапевт','Кардиолог','Педиатр','Невролог','Гинеколог','Хирург']

export default function DoctorsPage() {
  const { doctors, loading } = useDoctors()
  const [filter, setFilter] = useState('Все')

  const filtered = filter === 'Все' ? doctors : doctors.filter(d => d.specialty === filter)

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 20px 60px' }}>
      <SectionTitle title="Наши врачи" subtitle="Квалифицированные специалисты клиники Ден Соолук" />

      <div style={{ display:'flex', gap:8, flexWrap:'wrap', justifyContent:'center', marginBottom:36 }}>
        {SPECS.map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{
            padding:'8px 18px', borderRadius:20, border:'1.5px solid',
            borderColor: filter === s ? '#0E7C5A' : '#E5E7EB',
            background: filter === s ? '#0E7C5A' : 'white',
            color: filter === s ? 'white' : '#374151',
            fontSize:14, fontWeight:500, cursor:'pointer'
          }}>{s}</button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign:'center', padding:60, color:'#6B7280' }}>Загрузка...</div>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px, 1fr))', gap:20 }}>
          {filtered.map(d => (
            <DoctorCard key={d.id} name={d.name} specialty={d.specialty}
              experience={`${d.experience} лет опыта`} rating={d.rating}
              price={d.price} available={d.available} />
          ))}
          {filtered.length === 0 && (
            <div style={{ gridColumn:'1/-1', textAlign:'center', padding:60, color:'#9CA3AF' }}>
              Врачи не найдены
            </div>
          )}
        </div>
      )}
    </div>
  )
}