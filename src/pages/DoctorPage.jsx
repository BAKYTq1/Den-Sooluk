    import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { doctorsService } from '../services/doctorsService'
import { appointmentsService } from '../services/appointmentsService'
import { reviewsService } from '../services/reviewsService'
import QRCode from '../components/ui/QRCode'

const SCHEDULE_MAP = { 'Дш':'Пн','Шш':'Вт','Шр':'Ср','Бш':'Чт','Жм':'Пт','Иш':'Сб','Жк':'Вс' }
const ALL_DAYS = ['Дш','Шш','Шр','Бш','Жм','Иш','Жк']
const TIMES = ['09:00','09:30','10:00','10:30','11:00','11:30','12:00','14:00','14:30','15:00','15:30','16:00','16:30','17:00']
const VISIT_TYPES = ['Первичный приём','Повторный приём','Срочный приём']

export default function DoctorPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [doctor, setDoctor] = useState(null)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('info') // info | booking
  const [form, setForm] = useState({ patientName:'', patientPhone:'', date:'', time:'', visitType: VISIT_TYPES[0], complaint:'' })
  const [sending, setSending] = useState(false)
  const [ticket, setTicket] = useState(null)

  useEffect(() => {
    Promise.all([
      doctorsService.getById(id),
      reviewsService.getApproved()
    ]).then(([doc, revs]) => {
      setDoctor(doc)
      setReviews(revs.filter(r => r.doctorId === id))
      setLoading(false)
    })
  }, [id])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleBook = async () => {
    if (!form.patientName || !form.patientPhone || !form.date || !form.time) {
      alert('Заполните все обязательные поля')
      return
    }
    setSending(true)
    const ref = await appointmentsService.add({
      ...form,
      doctorId: id,
      doctorName: doctor.name,
      doctorSpec: doctor.specialty,
    })
    setTicket({
      id: ref.id.slice(0, 8).toUpperCase(),
      fullId: ref.id,
      doctor: doctor.name,
      specialty: doctor.specialty,
      date: form.date,
      time: form.time,
      patient: form.patientName,
      phone: form.patientPhone,
    })
    setSending(false)
  }

  const today = new Date().toISOString().split('T')[0]

  const inputStyle = {
    width:'100%', padding:'11px 14px',
    border:'1.5px solid #E5E7EB', borderRadius:10,
    fontSize:14, outline:'none', fontFamily:'inherit', color:'#111827'
  }

  if (loading) return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'60vh', color:'#6B7280' }}>
      Загрузка...
    </div>
  )

  if (!doctor) return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:'60vh', gap:16 }}>
      <div style={{ fontSize:48 }}>🔍</div>
      <p style={{ color:'#6B7280' }}>Врач не найден</p>
      <button onClick={() => navigate('/doctors')} style={{ background:'#0E7C5A', color:'white', border:'none', borderRadius:8, padding:'10px 24px', fontWeight:600, cursor:'pointer' }}>
        Все врачи
      </button>
    </div>
  )

  const initials = doctor.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

  // QR экран
  if (ticket) return (
    <div style={{ maxWidth:480, margin:'40px auto', padding:'0 20px 60px', textAlign:'center' }}>
      <div style={{ fontSize:56, marginBottom:12 }}>✅</div>
      <h2 style={{ fontSize:24, fontWeight:800, color:'#111827', marginBottom:8 }}>Запись принята!</h2>
      <p style={{ color:'#6B7280', marginBottom:28 }}>Покажите QR-код на стойке регистрации</p>

      <div style={{ background:'white', border:'1px solid #E5E7EB', borderRadius:20, padding:28, marginBottom:20 }}>
        <div style={{ background:'#F0FDF9', border:'1px solid #A7F3D0', borderRadius:12, padding:'12px 20px', marginBottom:20 }}>
          <div style={{ fontSize:13, color:'#6B7280' }}>Номер записи</div>
          <div style={{ fontSize:34, fontWeight:800, color:'#0E7C5A', letterSpacing:3 }}>#{ticket.id}</div>
        </div>

        {/* QR Code */}
        <div style={{ display:'flex', justifyContent:'center', marginBottom:20 }}>
          <QRCode value={`DEN-SOOLUK:${ticket.fullId}:${ticket.patient}:${ticket.date}:${ticket.time}`} size={180} />
        </div>

        {[
          ['Пациент', ticket.patient],
          ['Телефон', ticket.phone],
          ['Врач', ticket.doctor],
          ['Специальность', ticket.specialty],
          ['Дата', ticket.date],
          ['Время', ticket.time],
        ].map(([k,v]) => (
          <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid #F3F4F6', textAlign:'left' }}>
            <span style={{ fontSize:13, color:'#6B7280' }}>{k}</span>
            <span style={{ fontSize:13, fontWeight:600, color:'#111827' }}>{v}</span>
          </div>
        ))}
      </div>

      <div style={{ background:'#FEF3C7', border:'1px solid #FCD34D', borderRadius:10, padding:'12px 16px', fontSize:13, color:'#92400E', marginBottom:20 }}>
        ⏰ Пожалуйста, приходите за 15 минут до приёма
      </div>

      <button onClick={() => navigate('/doctors')} style={{ width:'100%', background:'#0E7C5A', color:'white', border:'none', borderRadius:10, padding:'13px', fontWeight:700, fontSize:15, cursor:'pointer' }}>
        Вернуться к врачам
      </button>
    </div>
  )

  return (
    <div style={{ maxWidth:900, margin:'0 auto', padding:'32px 20px 60px' }}>
      {/* Back */}
      <button onClick={() => navigate('/doctors')} style={{ background:'none', border:'none', color:'#6B7280', fontSize:14, cursor:'pointer', marginBottom:24, display:'flex', alignItems:'center', gap:6, fontFamily:'inherit' }}>
        ← Все врачи
      </button>

      {/* Doctor Header */}
      <div style={{ background:'white', border:'1px solid #E5E7EB', borderRadius:20, padding:32, marginBottom:24, display:'grid', gridTemplateColumns:'auto 1fr', gap:28, alignItems:'start' }}>
        <div style={{ width:100, height:100, borderRadius:'50%', background:'#0E7C5A', color:'white', display:'flex', alignItems:'center', justifyContent:'center', fontSize:32, fontWeight:800, flexShrink:0 }}>
          {initials}
        </div>
        <div>
          <h1 style={{ fontSize:24, fontWeight:800, color:'#111827', marginBottom:6 }}>{doctor.name}</h1>
          <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:12 }}>
            <span style={{ background:'#E8F8F3', color:'#0E7C5A', padding:'4px 12px', borderRadius:20, fontSize:13, fontWeight:600 }}>{doctor.specialty}</span>
            {doctor.available
              ? <span style={{ background:'#DCFCE7', color:'#15803D', padding:'4px 12px', borderRadius:20, fontSize:13, fontWeight:600 }}>● Доступен</span>
              : <span style={{ background:'#FEE2E2', color:'#DC2626', padding:'4px 12px', borderRadius:20, fontSize:13, fontWeight:600 }}>● Недоступен</span>
            }
          </div>
          <div style={{ display:'flex', gap:24, flexWrap:'wrap', marginBottom:14 }}>
            {doctor.experience && <div><div style={{ fontSize:22, fontWeight:800, color:'#0E7C5A' }}>{doctor.experience}</div><div style={{ fontSize:12, color:'#6B7280' }}>лет опыта</div></div>}
            {doctor.rating    && <div><div style={{ fontSize:22, fontWeight:800, color:'#D97706' }}>⭐ {doctor.rating}</div><div style={{ fontSize:12, color:'#6B7280' }}>рейтинг</div></div>}
            {doctor.price     && <div><div style={{ fontSize:22, fontWeight:800, color:'#111827' }}>{doctor.price} сом</div><div style={{ fontSize:12, color:'#6B7280' }}>за приём</div></div>}
          </div>
          {doctor.bio && <p style={{ fontSize:14, color:'#4B5563', lineHeight:1.7 }}>{doctor.bio}</p>}
        </div>
      </div>

      {/* Schedule */}
      <div style={{ background:'white', border:'1px solid #E5E7EB', borderRadius:16, padding:24, marginBottom:24 }}>
        <h3 style={{ fontSize:16, fontWeight:700, color:'#111827', marginBottom:16 }}>📅 Расписание</h3>
        <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:12 }}>
          {ALL_DAYS.map(d => {
            const active = (doctor.schedule || []).includes(d)
            return (
              <div key={d} style={{
                padding:'8px 16px', borderRadius:10, fontSize:14, fontWeight:600,
                background: active ? '#0E7C5A' : '#F3F4F6',
                color: active ? 'white' : '#9CA3AF',
              }}>
                {SCHEDULE_MAP[d] || d}
              </div>
            )
          })}
        </div>
        {(doctor.workStart && doctor.workEnd) && (
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'#F0FDF9', border:'1px solid #A7F3D0', borderRadius:10, padding:'8px 16px', fontSize:14, color:'#065F46', fontWeight:600 }}>
            🕐 Рабочие часы: {doctor.workStart} – {doctor.workEnd}
          </div>
        )}
      </div>

      {/* Contacts */}
      {(doctor.phone || doctor.email) && (
        <div style={{ background:'white', border:'1px solid #E5E7EB', borderRadius:16, padding:24, marginBottom:24, display:'flex', gap:24, flexWrap:'wrap' }}>
          {doctor.phone && <span style={{ fontSize:14, color:'#374151' }}>📞 {doctor.phone}</span>}
          {doctor.email && <span style={{ fontSize:14, color:'#374151' }}>✉️ {doctor.email}</span>}
        </div>
      )}

      {/* Tabs */}
      <div style={{ display:'flex', gap:4, background:'#F3F4F6', borderRadius:12, padding:4, marginBottom:24 }}>
        {[['info','💬 Отзывы'],['booking','📅 Записаться']].map(([key,label]) => (
          <button key={key} onClick={() => setTab(key)} style={{
            flex:1, padding:'11px', borderRadius:10, border:'none', cursor:'pointer',
            background: tab === key ? 'white' : 'transparent',
            color: tab === key ? '#0E7C5A' : '#6B7280',
            fontWeight: tab === key ? 700 : 500,
            fontSize:15, boxShadow: tab === key ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
            fontFamily:'inherit', transition:'all 0.15s'
          }}>{label}</button>
        ))}
      </div>

      {/* Reviews Tab */}
      {tab === 'info' && (
        <div>
          {reviews.length === 0 ? (
            <div style={{ textAlign:'center', padding:'40px 0', color:'#9CA3AF' }}>
              Отзывов пока нет
            </div>
          ) : (
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {reviews.map(r => (
                <div key={r.id} style={{ background:'white', border:'1px solid #E5E7EB', borderRadius:14, padding:20 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
                    <span style={{ fontWeight:600, color:'#111827' }}>{r.patientName}</span>
                    <span style={{ color:'#F59E0B' }}>{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</span>
                  </div>
                  <p style={{ fontSize:14, color:'#4B5563', lineHeight:1.65 }}>{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Booking Tab */}
      {tab === 'booking' && (
        <div style={{ background:'white', border:'1px solid #E5E7EB', borderRadius:16, padding:28 }}>
          <h3 style={{ fontSize:18, fontWeight:700, marginBottom:20, color:'#111827' }}>
            Запись к {doctor.name}
          </h3>
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
              <div>
                <label style={{ fontSize:13, fontWeight:500, color:'#374151', display:'block', marginBottom:6 }}>Ваше имя *</label>
                <input style={inputStyle} placeholder="Иванов Иван" value={form.patientName} onChange={e => set('patientName', e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize:13, fontWeight:500, color:'#374151', display:'block', marginBottom:6 }}>Телефон *</label>
                <input style={inputStyle} placeholder="+996 700 000 000" value={form.patientPhone} onChange={e => set('patientPhone', e.target.value)} />
              </div>
            </div>

            <div>
              <label style={{ fontSize:13, fontWeight:500, color:'#374151', display:'block', marginBottom:6 }}>Тип визита</label>
              <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                {VISIT_TYPES.map(t => (
                  <button key={t} onClick={() => set('visitType', t)} style={{
                    padding:'8px 16px', borderRadius:20, border:'1.5px solid',
                    borderColor: form.visitType === t ? '#0E7C5A' : '#E5E7EB',
                    background: form.visitType === t ? '#E8F8F3' : 'white',
                    color: form.visitType === t ? '#0E7C5A' : '#6B7280',
                    fontSize:13, fontWeight:500, cursor:'pointer', fontFamily:'inherit'
                  }}>{t}</button>
                ))}
              </div>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
              <div>
                <label style={{ fontSize:13, fontWeight:500, color:'#374151', display:'block', marginBottom:6 }}>Дата *</label>
                <input type="date" min={today} style={inputStyle} value={form.date} onChange={e => set('date', e.target.value)} />
              </div>
            </div>

            <div>
              <label style={{ fontSize:13, fontWeight:500, color:'#374151', display:'block', marginBottom:8 }}>Время *</label>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap:8 }}>
                {TIMES.map(t => (
                  <button key={t} onClick={() => set('time', t)} style={{
                    padding:'10px 4px', borderRadius:8, border:'1.5px solid',
                    borderColor: form.time === t ? '#0E7C5A' : '#E5E7EB',
                    background: form.time === t ? '#0E7C5A' : 'white',
                    color: form.time === t ? 'white' : '#374151',
                    fontSize:13, fontWeight:500, cursor:'pointer', fontFamily:'inherit'
                  }}>{t}</button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ fontSize:13, fontWeight:500, color:'#374151', display:'block', marginBottom:6 }}>Жалоба</label>
              <textarea style={{ ...inputStyle, minHeight:80, resize:'vertical' }} placeholder="Опишите симптомы..." value={form.complaint} onChange={e => set('complaint', e.target.value)} />
            </div>

            <button onClick={handleBook} disabled={sending || !doctor.available} style={{
              background: doctor.available ? '#0E7C5A' : '#D1D5DB',
              color:'white', border:'none', borderRadius:10,
              padding:'14px', fontWeight:700, fontSize:15,
              cursor: doctor.available ? 'pointer' : 'not-allowed',
              fontFamily:'inherit'
            }}>
              {sending ? 'Записываем...' : doctor.available ? '✓ Подтвердить запись' : 'Врач недоступен'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}