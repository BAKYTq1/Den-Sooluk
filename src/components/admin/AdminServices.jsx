import { useState, useEffect } from 'react'
import { servicesService } from '../../services/servicesService'

const EMPTY = { name:'', description:'', price:'', duration:'', category:'' }
const CATS = ['Диагностика','Специализация','Терапия','Хирургия','Реабилитация']

export default function AdminServices() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(EMPTY)
  const [editId, setEditId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    setLoading(true)
    setServices(await servicesService.getAll())
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const openAdd = () => { setForm(EMPTY); setEditId(null); setShowForm(true) }
  const openEdit = (s) => {
    setForm({ name:s.name, description:s.description||'', price:s.price||'', duration:s.duration||'', category:s.category||'' })
    setEditId(s.id)
    setShowForm(true)
  }

  const handleSave = async () => {
    if (!form.name) return alert('Введите название')
    setSaving(true)
    const data = { ...form, price: Number(form.price), duration: Number(form.duration) }
    if (editId) await servicesService.update(editId, data)
    else await servicesService.add(data)
    await load()
    setShowForm(false)
    setSaving(false)
  }

  const handleDelete = async (id) => {
    if (!confirm('Удалить услугу?')) return
    await servicesService.delete(id)
    await load()
  }

  const inputStyle = { width:'100%', padding:'10px 12px', border:'1.5px solid #E5E7EB', borderRadius:8, fontSize:14, outline:'none', fontFamily:'inherit' }
  const labelStyle = { fontSize:13, fontWeight:500, color:'#374151', display:'block', marginBottom:4 }

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
        <h2 style={{ fontSize:18, fontWeight:700, color:'#111827' }}>
          Услуги <span style={{ color:'#6B7280', fontWeight:400, fontSize:15 }}>({services.length})</span>
        </h2>
        <button onClick={openAdd} style={{ background:'#0E7C5A', color:'white', border:'none', borderRadius:8, padding:'10px 20px', fontWeight:600, cursor:'pointer', fontSize:14 }}>
          + Добавить услугу
        </button>
      </div>

      {showForm && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.4)', zIndex:999, display:'flex', alignItems:'center', justifyContent:'center', padding:20 }}>
          <div style={{ background:'white', borderRadius:16, padding:28, width:'100%', maxWidth:480 }}>
            <h3 style={{ fontSize:18, fontWeight:700, marginBottom:20 }}>{editId ? 'Редактировать' : 'Добавить услугу'}</h3>
            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              <div>
                <label style={labelStyle}>Название *</label>
                <input style={inputStyle} value={form.name} onChange={e => set('name', e.target.value)} placeholder="УЗИ диагностика" />
              </div>
              <div>
                <label style={labelStyle}>Описание</label>
                <textarea style={{ ...inputStyle, minHeight:70, resize:'vertical' }} value={form.description} onChange={e => set('description', e.target.value)} />
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
                <div>
                  <label style={labelStyle}>Цена (сом)</label>
                  <input style={inputStyle} type="number" value={form.price} onChange={e => set('price', e.target.value)} />
                </div>
                <div>
                  <label style={labelStyle}>Длительность (мин)</label>
                  <input style={inputStyle} type="number" value={form.duration} onChange={e => set('duration', e.target.value)} />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Категория</label>
                <select style={inputStyle} value={form.category} onChange={e => set('category', e.target.value)}>
                  <option value="">Выберите...</option>
                  {CATS.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div style={{ display:'flex', gap:10, marginTop:8 }}>
                <button onClick={() => setShowForm(false)} style={{ flex:1, background:'white', border:'1.5px solid #E5E7EB', borderRadius:8, padding:'11px', fontWeight:600, cursor:'pointer' }}>Отмена</button>
                <button onClick={handleSave} disabled={saving} style={{ flex:2, background:'#0E7C5A', color:'white', border:'none', borderRadius:8, padding:'11px', fontWeight:600, cursor:'pointer' }}>
                  {saving ? 'Сохраняем...' : editId ? 'Сохранить' : 'Добавить'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign:'center', padding:40, color:'#6B7280' }}>Загрузка...</div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {services.map(s => (
            <div key={s.id} style={{ background:'white', border:'1px solid #E5E7EB', borderRadius:12, padding:'16px 20px', display:'flex', alignItems:'center', gap:16 }}>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, color:'#111827' }}>{s.name}</div>
                <div style={{ fontSize:13, color:'#6B7280', marginTop:2 }}>{s.category} · {s.duration} мин · {s.price} сом</div>
                {s.description && <div style={{ fontSize:13, color:'#9CA3AF', marginTop:2 }}>{s.description}</div>}
              </div>
              <div style={{ display:'flex', gap:8 }}>
                <button onClick={() => openEdit(s)} style={{ background:'#F3F4F6', border:'none', borderRadius:8, padding:'8px 14px', cursor:'pointer', fontSize:13, fontWeight:500 }}>✏️</button>
                <button onClick={() => handleDelete(s.id)} style={{ background:'#FEE2E2', color:'#DC2626', border:'none', borderRadius:8, padding:'8px 14px', cursor:'pointer', fontSize:13, fontWeight:500 }}>🗑️</button>
              </div>
            </div>
          ))}
          {services.length === 0 && (
            <div style={{ textAlign:'center', padding:40, color:'#9CA3AF' }}>Услуги не добавлены</div>
          )}
        </div>
      )}
    </div>
  )
}