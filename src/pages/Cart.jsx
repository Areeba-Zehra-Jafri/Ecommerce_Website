import { Link } from "react-router-dom"
import "./Cart.css"

export default function Cart({ cart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div id="cart">
      <h2>Your Cart</h2>

      {cart.length === 0
        ? <div id="empty-cart">
            <p>Your cart is empty.</p>
            <Link to="/products"><button>Browse Products</button></Link>
          </div>
        : <div id="cart-items">
            {cart.map((item, i) => (
              <div className="cart-row" key={i}>
                <span>{item.name}</span>
                <span>${item.price}</span>
              </div>
            ))}
            <div id="cart-total">
              <span>Total</span>
              <span>${total}</span>
            </div>
            <Link to="/checkout">
              <button id="checkout-btn">Proceed to Checkout</button>
            </Link>
          </div>
      }
    </div>
  )
}