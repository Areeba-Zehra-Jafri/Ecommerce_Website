import { useState } from "react"
import "./Products.css"

const products = [
  { id: 1, name: "Shoes",       price: 50,  desc: "Comfortable everyday sneakers" },
  { id: 2, name: "Shirt",       price: 30,  desc: "Breathable cotton casual shirt" },
  { id: 3, name: "Watch",       price: 100, desc: "Sleek minimalist timepiece" },
  { id: 4, name: "Bag",         price: 70,  desc: "Stylish carry-all tote bag" },
  { id: 5, name: "Sunglasses",  price: 45,  desc: "UV-protected polarized lenses" },
  { id: 6, name: "Cap",         price: 25,  desc: "Adjustable snapback cap" },
]

export default function Products({ cart, setCart }) {
  const [added, setAdded] = useState({})

  function addToCart(item) {
    setCart([...cart, item])
    setAdded(prev => ({ ...prev, [item.id]: true }))
    setTimeout(() => setAdded(prev => ({ ...prev, [item.id]: false })), 1200)
  }

  return (
    <div id="products">
      <h2>Our Products</h2>
      <div id="products-grid">
        {products.map(p => (
          <div className="product-card" key={p.id}>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <div className="product-footer">
              <span className="price">${p.price}</span>
              <button
                className={added[p.id] ? "add-btn added" : "add-btn"}
                onClick={() => addToCart(p)}
              >
                {added[p.id] ? "✓ Added" : "+ Add to Cart"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}