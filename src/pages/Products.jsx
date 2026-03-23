const products = [
  { id: 1, name: "Shoes", price: 50 },
  { id: 2, name: "Shirt", price: 30 },
  { id: 3, name: "Watch", price: 100 },
]

export default function Products({ cart, setCart }) {

  function addToCart(item) {
    setCart([...cart, item]) // add item to cart
  }

  return (
    <div className="bg-orange-100 min-h-screen p-5">
      <h2 className="text-2xl text-red-900 font-bold mb-4">Products</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((p) => (
          <div key={p.id} className="border p-4 rounded shadow hover:shadow-lg transition">
            <h3 className="text-lg text-yellow-800 font-semibold">{p.name}</h3>
            <p className="text-red-700 cursor-pointer" onClick={() => addToCart(p)}>
              ${p.price} (click to add)
            </p>
            <button
              className="mt-2 bg-yellow-500 text-white px-3 py-1 rounded hover:bg-blue-600"
              onClick={() => addToCart(p)}
            >
              Add
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}