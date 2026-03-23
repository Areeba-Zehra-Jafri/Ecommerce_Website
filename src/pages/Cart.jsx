import { Link } from "react-router-dom"

export default function Cart({ cart }) {
  return (
   <div className="bg-orange-100 min-h-screen p-5">
      <h2 className="text-2xl text-red-800 font-bold mb-4">Cart</h2>

      {cart.length === 0 ? (
        <p className="text-yellow-700">Your cart is empty</p>
      ) : (
        <div className="space-y-2">
          {cart.map((item, i) => (
            <div key={i} className="border p-3 rounded flex justify-between bg-gray-50">
              <span>{item.name}</span>
              <span>${item.price}</span>
            </div>
          ))}
        </div>
      )}

      {cart.length > 0 && (
        <Link to="/checkout">
          <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
            Checkout
          </button>
        </Link>
      )}
    </div>
  )
}