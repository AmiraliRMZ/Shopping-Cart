import React, { useReducer } from "react";
import { reducer } from "./store/use-cart";
import type { CartType } from "./store/use-cart";
import { products } from "./store/products";

const App: React.FC = () => {
  // cart state
  const [cart, dispatch] = useReducer(reducer, {} as CartType);

  // total price
  const totalPrice = Object.entries(cart).reduce((sum, [id, count]) => {
    const item = products.find((p) => p.id === Number(id))!;
    return sum + item.price * count;
  }, 0);

  return (
    <div className="p-6 max-w-5xl mx-auto font-sans bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">Online Store</h1>

      {/* Products list */}
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6 mb-12">
        {products.map((product) => (
          <div key={product.id} className="bg-white p-5 rounded-lg shadow-md flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-4">{product.price.toLocaleString()} Toman</p>
            </div>

            {/* Quantity controls */}
            <div className="flex items-center gap-3">
              <button onClick={() => dispatch({ type: "add", id: product.id })} className="bg-blue-600 text-white px-4 py-1 rounded-lg">+</button>
              <span className="font-bold text-gray-700 text-lg">{cart[product.id] || 0}</span>
              <button onClick={() => dispatch({ type: "remove", id: product.id })} className="bg-red-600 text-white px-4 py-1 rounded-lg">-</button>
            </div>
          </div>
        ))}
      </div>

      {/* Cart header */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-2xl font-bold">Shopping Cart</h2>
        {Object.keys(cart).length > 0 && <button onClick={() => dispatch({ type: "clear" })} className="bg-red-700 text-white px-4 py-1 rounded-lg text-sm">Reset</button>}
      </div>

      {/* Cart items */}
      <div className="bg-white rounded-lg shadow-md p-5">
        {Object.keys(cart).length === 0 ? (
          <p className="text-gray-600">Your cart is empty</p>
        ) : (
          <div className="space-y-3">
            {Object.entries(cart).map(([id, count]) => {
              const item = products.find((p) => p.id === Number(id))!;
              return (
                <div key={id} className="flex justify-between items-center border-b border-gray-200 pb-2">
                  <div className="flex flex-col">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-gray-500 text-sm">{count} pcs</span>
                  </div>

                  {/* Price & remove */}
                  <div className="flex items-center gap-3">
                    <span className="font-semibold">{(item.price * count).toLocaleString()} Toman</span>
                    <button onClick={() => dispatch({ type: "removeAll", id: item.id })} className="bg-red-700 text-white px-3 py-1 rounded-lg text-sm">Remove</button>
                  </div>
                </div>
              );
            })}

            {/* Total */}
            <div className="mt-4 flex justify-end text-lg font-bold">Total: {totalPrice.toLocaleString()} Toman</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
