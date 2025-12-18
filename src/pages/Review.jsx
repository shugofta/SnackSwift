import { useNavigate } from 'react-router-dom'
import { SHOPS } from '../data/shops'

const CART_KEY = 'snackswift_cart'

export default function Review(){
  const nav = useNavigate()
  const cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]')

  if (cart.length === 0) {
    return (
      <div style={{ padding:24 }}>
        <div className="card">
          <h2>Review Order</h2>
          <p>Your cart is empty. Please add items from a shop first.</p>
          <button onClick={() => nav('/shops')}>Go to Shops</button>

          {/* small debug (remove later) */}
          <p style={{ marginTop: 12, fontSize: 12, opacity: 0.7 }}>
            Debug: localStorage key "{CART_KEY}" has no items.
          </p>
        </div>
      </div>
    )
  }

  const shopId = cart[0].shop
  const shop = SHOPS[String(shopId)]
  const total = cart.reduce((s,i)=> s + Number(i.price)*i.quantity, 0)

  const proceed = () => {
    alert('Proceed to pay (placeholder). Next: send order to backend.')
  }

  return (
    <div style={{ padding:24 }}>
      <div className="card">
        <h2>Review Order</h2>

        <p><b>Shop:</b> {shop?.name || `#${shopId}`}</p>
        <p><b>Address:</b> {shop?.address || 'Address not found'}</p>

        <ul>
          {cart.map((i,idx)=> (
            <li key={idx}>
              {i.name} x {i.quantity} — ৳{i.price}
            </li>
          ))}
        </ul>

        <p><b>Total:</b> ৳{total}</p>

        <button onClick={proceed}>Proceed to pay</button>
      </div>
    </div>
  )
}
