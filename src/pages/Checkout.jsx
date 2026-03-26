import { useState } from "react"
import "./Checkout.css"

export default function Checkout() {
  const [name, setName]       = useState("")
  const [address, setAddress] = useState("")
  const [placed, setPlaced]   = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setPlaced(true)
  }

  if (placed) {
    return (
      <div id="order-placed">
        <h2>Order Placed!</h2>
        <p>Thanks, <b>{name}</b>! Your order is on its way.</p>
      </div>
    )
  }

  return (
    <div id="checkout">
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" required />

        <label>Delivery Address</label>
        <input value={address} onChange={e => setAddress(e.target.value)} placeholder="123 Main St, City" required />

        <button type="submit">Place Order</button>
      </form>
    </div>
  )
}