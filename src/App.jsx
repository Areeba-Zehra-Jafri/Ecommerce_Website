import { Routes, Route, Link, useLocation } from "react-router-dom"
import { useState } from "react"
import Home from "./pages/Home"
import Products from "./pages/Products"
import Cart from "./pages/Cart"
import Checkout from "./pages/Checkout"
import "./App.css"

function Navbar({ cartCount }) {
  const location = useLocation()

  return (
    <nav id="navbar">
      <span id="logo">LimeShop</span>
      <div id="nav-links">
        <Link className={location.pathname === "/"          ? "nav-link active" : "nav-link"} to="/">Home</Link>
        <Link className={location.pathname === "/products"  ? "nav-link active" : "nav-link"} to="/products">Products</Link>
        <Link className={location.pathname === "/cart"      ? "nav-link active" : "nav-link"} to="/cart">Cart ({cartCount})</Link>
      </div>
    </nav>
  )
}

function App() {
  const [cart, setCart] = useState([])

  return (
    <div id="app">
      <Navbar cartCount={cart.length} />
      <main id="main">
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/products" element={<Products cart={cart} setCart={setCart} />} />
          <Route path="/cart"     element={<Cart cart={cart} />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>
    </div>
  )
}

export default App