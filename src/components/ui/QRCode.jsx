export default function QRCode({ value, size = 160 }) {
  // Простой визуальный QR на основе хэша строки
  const hash = (str) => {
    let h = 0
    for (let i = 0; i < str.length; i++) {
      h = ((h << 5) - h) + str.charCodeAt(i)
      h |= 0
    }
    return Math.abs(h)
  }

  const modules = 21
  const cell = Math.floor(size / modules)
  const actualSize = cell * modules

  const grid = Array.from({ length: modules }, (_, row) =>
    Array.from({ length: modules }, (_, col) => {
      // Угловые маркеры
      const inCorner = (r, c, or, oc) =>
        r >= or && r <= or+6 && c >= oc && c <= oc+6
      if (inCorner(row,col,0,0)||inCorner(row,col,0,14)||inCorner(row,col,14,0)) {
        const dr0 = Math.min(row,6-row), dc0 = Math.min(col,6-col)
        const dr1 = Math.min(row,6-row), dc1 = Math.min(col-14,20-col)
        const dr2 = Math.min(row-14,20-row), dc2 = Math.min(col,6-col)
        const inner = (dr,dc) => dr >= 0 && dc >= 0 && (dr <= 1||dc <= 1) ? true : dr === 3 && dc === 3
        if (inCorner(row,col,0,0))  return !(Math.min(row,6-row)===2||Math.min(col,6-col)===2)
        if (inCorner(row,col,0,14)) return !(Math.min(row,6-row)===2||Math.min(col-14,20-col)===2)
        if (inCorner(row,col,14,0)) return !(Math.min(row-14,20-row)===2||Math.min(col,6-col)===2)
      }
      // Данные на основе хэша
      const h = hash(value + row * 100 + col)
      return (h % 3) !== 0
    })
  )

  return (
    <div style={{
      display: 'inline-block',
      padding: 12,
      background: 'white',
      border: '2px solid #E5E7EB',
      borderRadius: 12,
    }}>
      <svg width={actualSize} height={actualSize} viewBox={`0 0 ${actualSize} ${actualSize}`}>
        {grid.map((row, ri) =>
          row.map((dark, ci) =>
            dark ? (
              <rect
                key={`${ri}-${ci}`}
                x={ci * cell} y={ri * cell}
                width={cell} height={cell}
                fill="#0E7C5A"
              />
            ) : null
          )
        )}
      </svg>
      <div style={{ textAlign:'center', marginTop:8, fontSize:11, color:'#9CA3AF', fontWeight:600, letterSpacing:1 }}>
        DEN SOOLUK
      </div>
    </div>
  )
}