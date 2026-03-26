import { Link } from "react-router-dom"
import "./Home.css"

export default function Home() {
  return (
    <div id="home">
      <h1>Fresh Picks. Lime Prices.</h1>
      <p>Top-quality products at unbeatable prices.</p>

      <div id="home-btns">
        <Link to="/products"><button id="shop-btn">Shop Now</button></Link>
        <Link to="/cart"><button id="cart-btn">View Cart</button></Link>
      </div>

      <div id="features">
        <div className="feature-card">
          <h3>Fast Delivery</h3>
          <p>Get your order in 2-3 business days.</p>
        </div>
        <div className="feature-card">
          <h3>Premium Quality</h3>
          <p>Every product is carefully selected.</p>
        </div>
        <div className="feature-card">
          <h3>Secure Checkout</h3>
          <p>Your data is always safe with us.</p>
        </div>
      </div>
    </div>
  )
}