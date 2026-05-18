import { useState } from 'react'
import { useDoctors } from '../../hooks/useDoctors'
import { doctorsService } from '../../services/doctorsService'

const EMPTY = { 
  name: '', 
  specialty: '', 
  experience: '', 
  price: '', 
  phone: '', 
  email: '', 
  bio: '', 
  available: true, 
  workStart: '09:00', 
  workEnd: '18:00', 
  schedule: [] 
}

const SPECS = ['Терапевт', 'Кардиолог', 'Педиатр', 'Невролог', 'Гинеколог', 'Хирург', 'Стоматолог', 'Офтальмолог']
const DAYS = [
  { key: 'Дш', label: 'Пн' }, { key: 'Шш', label: 'Вт' }, { key: 'Шр', label: 'Ср' },
  { key: 'Бш', label: 'Чт' }, { key: 'Жм', label: 'Пт' }, { key: 'Иш', label: 'Сб' }, { key: 'Жк', label: 'Вс' }
]

export default function AdminDoctors() {
  const { doctors, loading, reload } = useDoctors()
  const [form, setForm] = useState(EMPTY)
  const [editId, setEditId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const openAdd = () => { setForm(EMPTY); setEditId(null); setShowForm(true) }
  
  const openEdit = (d) => {
    setForm({
      name: d.name,
      specialty: d.specialty,
      experience: d.experience,
      price: d.price,
      phone: d.phone || '',
      email: d.email || '',
      bio: d.bio || '',
      available: d.available,
      workStart: d.workStart || '09:00',
      workEnd: d.workEnd || '18:00',
      schedule: d.schedule || []
    })
    setEditId(d.id)
    setShowForm(true)
  }

  const handleSave = async () => {
    if (!form.name || !form.specialty) return alert('Заполните имя и специализацию')
    setSaving(true)
    try {
      const data = { 
        ...form, 
        experience: Number(form.experience), 
        price: Number(form.price),
        schedule: form.schedule || []
      }
      if (editId) await doctorsService.update(editId, data)
      else await doctorsService.add(data)
      await reload()
      setShowForm(false)
    } catch (e) {
      alert('Ошибка при сохранении')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Удалить врача?')) return
    await doctorsService.delete(id)
    await reload()
  }

  const inputStyle = {
    width: '100%', padding: '10px 12px', border: '1.5px solid #E5E7EB',
    borderRadius: 8, fontSize: 14, outline: 'none', fontFamily: 'inherit'
  }
  const labelStyle = { fontSize: 13, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 4 }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: '#111827' }}>
          Врачи <span style={{ color: '#6B7280', fontWeight: 400, fontSize: 15 }}>({doctors.length})</span>
        </h2>
        <button onClick={openAdd} style={{ background: '#0E7C5A', color: 'white', border: 'none', borderRadius: 8, padding: '10px 20px', fontWeight: 600, cursor: 'pointer', fontSize: 14 }}>
          + Добавить врача
        </button>
      </div>

      {showForm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div style={{ background: 'white', borderRadius: 16, padding: 28, width: '100%', maxWidth: 520, maxHeight: '90vh', overflowY: 'auto' }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>
              {editId ? 'Редактировать врача' : 'Добавить врача'}
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={labelStyle}>Имя *</label>
                <input style={inputStyle} placeholder="Полное имя" value={form.name} onChange={e => set('name', e.target.value)} />
              </div>

              <div>
                <label style={labelStyle}>Специализация *</label>
                <select style={inputStyle} value={form.specialty} onChange={e => set('specialty', e.target.value)}>
                  <option value="">Выберите...</option>
                  {SPECS.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={labelStyle}>Опыт (лет)</label>
                  <input style={inputStyle} type="number" value={form.experience} onChange={e => set('experience', e.target.value)} />
                </div>
                <div>
                  <label style={labelStyle}>Цена (сом)</label>
                  <input style={inputStyle} type="number" value={form.price} onChange={e => set('price', e.target.value)} />
                </div>
              </div>

              {/* Часы работы */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={labelStyle}>Начало работы</label>
                  <input style={inputStyle} type="time" value={form.workStart} onChange={e => set('workStart', e.target.value)} />
                </div>
                <div>
                  <label style={labelStyle}>Конец работы</label>
                  <input style={inputStyle} type="time" value={form.workEnd} onChange={e => set('workEnd', e.target.value)} />
                </div>
              </div>

              {/* Рабочие дни */}
              <div>
                <label style={labelStyle}>Рабочие дни</label>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
                  {DAYS.map(d => {
                    const selected = (form.schedule || []).includes(d.key)
                    return (
                      <button key={d.key} type="button"
                        onClick={() => {
                          const curr = form.schedule || []
                          set('schedule', selected ? curr.filter(x => x !== d.key) : [...curr, d.key])
                        }}
                        style={{
                          padding: '6px 12px', borderRadius: 20, border: '1.5px solid',
                          borderColor: selected ? '#0E7C5A' : '#E5E7EB',
                          background: selected ? '#E8F8F3' : 'white',
                          color: selected ? '#0E7C5A' : '#6B7280',
                          fontSize: 12, fontWeight: 600, cursor: 'pointer'
                        }}
                      >{d.label}</button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label style={labelStyle}>Биография</label>
                <textarea style={{ ...inputStyle, minHeight: 60, resize: 'vertical' }} placeholder="Описание..." value={form.bio} onChange={e => set('bio', e.target.value)} />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <input type="checkbox" id="available" checked={form.available} onChange={e => set('available', e.target.checked)} style={{ width: 18, height: 18, accentColor: '#0E7C5A' }} />
                <label htmlFor="available" style={{ fontSize: 14, color: '#374151' }}>Доступен для записи</label>
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
                <button onClick={() => setShowForm(false)} style={{ flex: 1, background: 'white', border: '1.5px solid #E5E7EB', borderRadius: 8, padding: '11px', fontWeight: 600, cursor: 'pointer' }}>
                  Отмена
                </button>
                <button onClick={handleSave} disabled={saving} style={{ flex: 2, background: '#0E7C5A', color: 'white', border: 'none', borderRadius: 8, padding: '11px', fontWeight: 600, cursor: 'pointer' }}>
                  {saving ? 'Сохраняем...' : editId ? 'Сохранить' : 'Добавить'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Doctor List */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40, color: '#6B7280' }}>Загрузка...</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {doctors.map(d => (
            <div key={d.id} style={{ background: 'white', border: '1px solid #E5E7EB', borderRadius: 12, padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#0E7C5A', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 15, flexShrink: 0 }}>
                {d.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, color: '#111827', fontSize: 15 }}>{d.name}</div>
                <div style={{ fontSize: 13, color: '#6B7280', marginTop: 2 }}>{d.specialty} · {d.experience} лет · {d.price} сом</div>
              </div>
              <span style={{ padding: '4px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: d.available ? '#DCFCE7' : '#FEE2E2', color: d.available ? '#15803D' : '#DC2626', flexShrink: 0 }}>
                {d.available ? 'Доступен' : 'Недоступен'}
              </span>
              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                <button onClick={() => openEdit(d)} style={{ background: '#F3F4F6', border: 'none', borderRadius: 8, padding: '8px 14px', cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>✏️</button>
                <button onClick={() => handleDelete(d.id)} style={{ background: '#FEE2E2', color: '#DC2626', border: 'none', borderRadius: 8, padding: '8px 14px', cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>🗑️</button>
              </div>
            </div>
          ))}
          {doctors.length === 0 && (
            <div style={{ textAlign: 'center', padding: 40, color: '#9CA3AF' }}>Врачи не добавлены</div>
          )}
        </div>
      )}
    </div>
  )
}