import { SHOP_LIST } from '../data/shops';


export default function ShopGrid() {
  const shops = SHOP_LIST
  return (
    <div style={{ padding: 24 }}>
      <h2>Shops</h2>
      <div style={{ display:'grid', gap:12, gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))' }}>
        {shops.map(s => (
          <a key={s.id} href={`/shops/${s.id}`} style={{ border:'1px solid #ddd', padding:16, borderRadius:8, textDecoration:'none', color:'#111' }}>
            <div style={{ fontWeight:600 }}>{s.name}</div>
            <div style={{ opacity:.7 }}>{s.address}</div>
          </a>
        ))}
      </div>
    </div>
  )
}

