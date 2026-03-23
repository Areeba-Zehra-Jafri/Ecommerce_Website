import { useState } from "react"

export default function Checkout() {
  const [name, setName] = useState("")
  const [address, setAddress] = useState("")

  function handleSubmit(e) {
    e.preventDefault()
    alert(`Order placed for ${name}!`)
  }

  return (
<div className="bg-orange-100 min-h-screen p-5">
      <h2 className="text-2xl text-red-900 font-bold mb-4">Checkout</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Your Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Place Order
        </button>
      </form>
    </div>
  )
}