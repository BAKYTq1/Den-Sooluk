import { useState, useEffect } from 'react'
import { doctorsService } from '../services/doctorsService'
import { appointmentsService } from '../services/appointmentsService'

const TIMES = ['09:00','09:30','10:00','10:30','11:00','11:30','12:00','14:00','14:30','15:00','15:30','16:00','16:30','17:00']

const VISIT_TYPES = ['Первичный приём', 'Повторный приём', 'Срочный приём']

function BookingPage() {
  const [doctors, setDoctors] = useState([])
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    patientName: '', patientPhone: '', patientEmail: '',
    doctorId: '', date: '', time: '', visitType: VISIT_TYPES[0], complaint: ''
  })
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [ticketId, setTicketId] = useState('')

  useEffect(() => {
    doctorsService.getAll().then(setDoctors)
  }, [])

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const handleSubmit = async () => {
    setSending(true)
    const ref = await appointmentsService.add(form)
    setTicketId(ref.id.slice(0, 8).toUpperCase())
    setDone(true)
    setSending(false)
  }

  const inputStyle = {
    width: '100%', padding: '11px 14px',
    border: '1.5px solid #E5E7EB', borderRadius: 8,
    fontSize: 14, outline: 'none', fontFamily: 'inherit'
  }

  const today = new Date().toISOString().split('T')[0]

  if (done) return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', maxWidth: 420, padding: 32 }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>✅</div>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: '#111827', marginBottom: 8 }}>
          Запись принята!
        </h2>
        <p style={{ color: '#6B7280', marginBottom: 24 }}>
          Мы свяжемся с вами для подтверждения.
        </p>
        <div style={{ background: '#F0FDF9', border: '1px solid #A7F3D0', borderRadius: 12, padding: 24, marginBottom: 24 }}>
          <div style={{ fontSize: 13, color: '#6B7280' }}>Номер записи</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#0E7C5A', letterSpacing: 2 }}>
            #{ticketId}
          </div>
          <div style={{ marginTop: 12, fontSize: 14, color: '#374151' }}>
            <div>{doctors.find(d => d.id === form.doctorId)?.name}</div>
            <div>{form.date} · {form.time}</div>
          </div>
        </div>
        <button
          onClick={() => { setDone(false); setStep(1); setForm({ patientName:'', patientPhone:'', patientEmail:'', doctorId:'', date:'', time:'', visitType: VISIT_TYPES[0], complaint:'' }) }}
          style={{ background: '#0E7C5A', color: 'white', border: 'none', borderRadius: 8, padding: '12px 28px', fontWeight: 600, cursor: 'pointer' }}
        >
          Новая запись
        </button>
      </div>
    </div>
  )

  return (
    <div style={{ maxWidth: 640, margin: '40px auto', padding: '0 20px 60px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: '#111827', marginBottom: 8 }}>
        Запись на приём
      </h1>
      <p style={{ color: '#6B7280', marginBottom: 32 }}>
        Заполните форму и мы свяжемся с вами для подтверждения
      </p>

      {/* Steps indicator */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 36 }}>
        {['Личные данные', 'Врач и время', 'Подтверждение'].map((label, i) => (
          <div key={i} style={{ flex: 1, textAlign: 'center' }}>
            <div style={{
              height: 4, borderRadius: 2, marginBottom: 6,
              background: step > i ? '#0E7C5A' : step === i + 1 ? '#0E7C5A' : '#E5E7EB'
            }} />
            <span style={{ fontSize: 12, color: step === i + 1 ? '#0E7C5A' : '#9CA3AF', fontWeight: step === i + 1 ? 600 : 400 }}>
              {label}
            </span>
          </div>
        ))}
      </div>

      <div style={{ background: 'white', border: '1px solid #E5E7EB', borderRadius: 16, padding: 28 }}>

        {/* Step 1 */}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Личные данные</h2>
            <div>
              <label style={{ fontSize: 13, color: '#374151', fontWeight: 500 }}>Ваше имя *</label>
              <input style={{ ...inputStyle, marginTop: 6 }} placeholder="Иванов Иван" value={form.patientName} onChange={e => set('patientName', e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 13, color: '#374151', fontWeight: 500 }}>Телефон *</label>
              <input style={{ ...inputStyle, marginTop: 6 }} placeholder="+996 700 000 000" value={form.patientPhone} onChange={e => set('patientPhone', e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 13, color: '#374151', fontWeight: 500 }}>Email</label>
              <input style={{ ...inputStyle, marginTop: 6 }} placeholder="email@gmail.com" value={form.patientEmail} onChange={e => set('patientEmail', e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 13, color: '#374151', fontWeight: 500 }}>Тип визита</label>
              <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
                {VISIT_TYPES.map(t => (
                  <button key={t} onClick={() => set('visitType', t)} style={{
                    padding: '8px 16px', borderRadius: 20, border: '1.5px solid',
                    borderColor: form.visitType === t ? '#0E7C5A' : '#E5E7EB',
                    background: form.visitType === t ? '#E8F8F3' : 'white',
                    color: form.visitType === t ? '#0E7C5A' : '#6B7280',
                    fontSize: 13, fontWeight: 500, cursor: 'pointer'
                  }}>{t}</button>
                ))}
              </div>
            </div>
            <div>
              <label style={{ fontSize: 13, color: '#374151', fontWeight: 500 }}>Жалоба / Причина визита</label>
              <textarea
                style={{ ...inputStyle, marginTop: 6, resize: 'vertical', minHeight: 80 }}
                placeholder="Опишите симптомы..."
                value={form.complaint}
                onChange={e => set('complaint', e.target.value)}
              />
            </div>
            <button
              onClick={() => { if (!form.patientName || !form.patientPhone) return alert('Заполните обязательные поля'); setStep(2) }}
              style={{ background: '#0E7C5A', color: 'white', border: 'none', borderRadius: 8, padding: '12px', fontWeight: 600, cursor: 'pointer', marginTop: 8 }}
            >
              Далее →
            </button>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Выберите врача и время</h2>
            <div>
              <label style={{ fontSize: 13, color: '#374151', fontWeight: 500 }}>Врач *</label>
              <select
                style={{ ...inputStyle, marginTop: 6 }}
                value={form.doctorId}
                onChange={e => set('doctorId', e.target.value)}
              >
                <option value="">Выберите врача...</option>
                {doctors.filter(d => d.available).map(d => (
                  <option key={d.id} value={d.id}>{d.name} — {d.specialty}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 13, color: '#374151', fontWeight: 500 }}>Дата *</label>
              <input
                type="date" min={today}
                style={{ ...inputStyle, marginTop: 6 }}
                value={form.date}
                onChange={e => set('date', e.target.value)}
              />
            </div>
            <div>
              <label style={{ fontSize: 13, color: '#374151', fontWeight: 500 }}>Время *</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 8 }}>
                {TIMES.map(t => (
                  <button key={t} onClick={() => set('time', t)} style={{
                    padding: '10px 4px', borderRadius: 8, border: '1.5px solid',
                    borderColor: form.time === t ? '#0E7C5A' : '#E5E7EB',
                    background: form.time === t ? '#0E7C5A' : 'white',
                    color: form.time === t ? 'white' : '#374151',
                    fontSize: 13, fontWeight: 500, cursor: 'pointer'
                  }}>{t}</button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
              <button onClick={() => setStep(1)} style={{ flex: 1, background: 'white', color: '#374151', border: '1.5px solid #E5E7EB', borderRadius: 8, padding: '12px', fontWeight: 600, cursor: 'pointer' }}>
                ← Назад
              </button>
              <button
                onClick={() => { if (!form.doctorId || !form.date || !form.time) return alert('Заполните все поля'); setStep(3) }}
                style={{ flex: 2, background: '#0E7C5A', color: 'white', border: 'none', borderRadius: 8, padding: '12px', fontWeight: 600, cursor: 'pointer' }}
              >
                Далее →
              </button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Подтверждение</h2>
            {[
              ['Пациент', form.patientName],
              ['Телефон', form.patientPhone],
              ['Врач', doctors.find(d => d.id === form.doctorId)?.name || '—'],
              ['Дата', form.date],
              ['Время', form.time],
              ['Тип визита', form.visitType],
              ...(form.complaint ? [['Жалоба', form.complaint]] : [])
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #F3F4F6' }}>
                <span style={{ fontSize: 14, color: '#6B7280' }}>{k}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#111827', textAlign: 'right', maxWidth: '60%' }}>{v}</span>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              <button onClick={() => setStep(2)} style={{ flex: 1, background: 'white', color: '#374151', border: '1.5px solid #E5E7EB', borderRadius: 8, padding: '12px', fontWeight: 600, cursor: 'pointer' }}>
                ← Назад
              </button>
              <button
                onClick={handleSubmit} disabled={sending}
                style={{ flex: 2, background: '#0E7C5A', color: 'white', border: 'none', borderRadius: 8, padding: '12px', fontWeight: 600, cursor: 'pointer' }}
              >
                {sending ? 'Отправляем...' : '✓ Подтвердить запись'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default BookingPage  