import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { SHOPS } from '../data/shops'

const CART_KEY = 'snackswift_cart'

export default function ShopDetail(){
  const { id } = useParams()
  const nav = useNavigate()
  const [shop, setShop] = useState(null)

  useEffect(() => {
    const s = SHOPS[id]
    setShop(s || null)
  }, [id])

  const add = (item) => {
    if (!shop) return
    const cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]')
    const idx = cart.findIndex(c => c.menu_item === item.id && c.shop === shop.id)
    if (idx >= 0) cart[idx].quantity += 1
    else cart.push({
      shop: shop.id,
      shopName: shop.name,
      menu_item: item.id,
      name: item.name,
      price: item.price,
      quantity: 1
    })
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }

  if (!shop) return <div style={{padding:24}}>Shop not found.</div>

  return (
    <div style={{ display:'grid', gridTemplateColumns:'1fr 320px', gap:16, padding:24 }}>
        <div className="card">
          <h2>{shop.name}</h2>
          {/* menu list */}
        </div>

        <aside className="card">
            <h3>Cart</h3>
            {/* cart summary */}
            </aside>
           


      <div>
        <h2>{shop.name}</h2>
        <div style={{opacity:.7, marginBottom:8}}>{shop.address}</div>
        <ul style={{ listStyle:'none', padding:0 }}>
          {shop.menu.map(m => (
            <li key={m.id} style={{ display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid #eee' }}>
              <div>{m.name} — ৳{m.price}</div>
              <button onClick={()=>add(m)}>Add</button>
            </li>
          ))}
        </ul>
      </div>

      <aside style={{ border:'1px solid #ddd', padding:16, borderRadius:8, position:'sticky', top:16, height:'fit-content' }}>
        <h3>Cart</h3>
        <CartSummary shopId={Number(id)} />
        <button onClick={()=>nav('/review')} style={{ marginTop:10 }}>
          Review cart and proceed
        </button>
      </aside>
    </div>
  )
}

function CartSummary({ shopId }){
  const [cart, setCart] = useState([])

  useEffect(()=>{
    const update=()=> {
      const all = JSON.parse(localStorage.getItem('snackswift_cart') || '[]')
      setCart(all.filter(i=>i.shop===shopId))
    }
    update()
    const iv = setInterval(update, 400)
    return ()=>clearInterval(iv)
  }, [shopId])

  const changeQty = (idx, delta) => {
    const all = JSON.parse(localStorage.getItem('snackswift_cart') || '[]')
    let list = all.filter(i=>i.shop===shopId)
    list[idx].quantity = Math.max(0, list[idx].quantity + delta)
    list = list.filter(i=>i.quantity>0)
    const others = all.filter(i=>i.shop!==shopId)
    localStorage.setItem('snackswift_cart', JSON.stringify([...others, ...list]))
  }

  const total = cart.reduce((s,i)=> s + Number(i.price)*i.quantity, 0)

  return cart.length===0 ? <p>Empty</p> : (
    <>
      <ul style={{ listStyle:'none', padding:0 }}>
        {cart.map((i,idx)=> (
          <li key={idx} style={{ display:'flex', justifyContent:'space-between', gap:8, margin:'6px 0' }}>
            <span>{i.name}</span>
            <div>
              <button onClick={()=>changeQty(idx,-1)}>-</button>
              <span style={{ padding:'0 8px' }}>{i.quantity}</span>
              <button onClick={()=>changeQty(idx,1)}>+</button>
              <span style={{ paddingLeft:8 }}>৳{i.price}</span>
            </div>
          </li>
        ))}
      </ul>
      <p><b>Total:</b> ৳{total}</p>
    </>
  )
}
