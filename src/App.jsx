import { Routes, Route, Link } from "react-router-dom"
import { useState } from "react"
import Home from "./pages/Home.jsx"
import Products from "./pages/Products.jsx"
import Cart from "./pages/Cart.jsx"
import Checkout from "./pages/Checkout.jsx"

function App() {
  const [cart, setCart] = useState([]) // stores cart items

  return (
    <div className="p-5 font-sans">

      {/* Navbar */}
      <nav className=" bg-orange-900 space-x-5">
        <Link to="/" className="text-yellow-600 hover:underline">Home</Link>
        <Link to="/products" className="text-yellow-600 hover:underline">Products</Link>
        <Link to="/cart" className="text-yellow-600 hover:underline">
          Cart ({cart.length})
        </Link>
      </nav>

      {/* Pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products cart={cart} setCart={setCart} />} />
        <Route path="/cart" element={<Cart cart={cart} />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>

    </div>
  )
}

export default App