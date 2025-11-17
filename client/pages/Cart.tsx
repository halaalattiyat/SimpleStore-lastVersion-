import { Layout } from "../components/Layout";
import { Link } from "react-router-dom";
import { ArrowRight, Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "../context/CartContext";

export function Cart() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCart();
  const totalPrice = getTotalPrice();
  const shippingCost = totalPrice > 50 ? 0 : 10;
  const tax = totalPrice * 0.1;
  const finalTotal = totalPrice + shippingCost + tax;

  if (items.length === 0) {
    return (
      <Layout>
        <section className="container mx-auto px-4 py-24 flex-grow flex items-center justify-center">
          <div className="text-center max-w-md">
            <div className="mb-8">
              <div className="text-6xl mb-4">🛒</div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Cart is Empty</h1>
            </div>
            <p className="text-lg text-gray-600 mb-8">
              Looks like you haven't added anything to your cart yet. Start shopping!
            </p>
            <Link
              to="/products"
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200"
            >
              Continue Shopping
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="container mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
          <p className="text-gray-600">
            You have <span className="font-semibold">{items.length}</span> item(s) in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              {/* Cart Item List */}
              <div className="divide-y divide-gray-200">
                {items.map((item) => (
                  <div key={item.id} className="p-6 flex gap-6 hover:bg-gray-50 transition">
                    {/* Product Image */}
                    <Link
                      to={`/products/${item.id}`}
                      className="flex-shrink-0 w-24 h-24 bg-gray-100 rounded-lg overflow-hidden"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-105 transition"
                      />
                    </Link>

                    {/* Product Info */}
                    <div className="flex-grow">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <Link
                            to={`/products/${item.id}`}
                            className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition"
                          >
                            {item.name}
                          </Link>
                          <p className="text-gray-600 text-sm mt-1">
                            ${item.price.toFixed(2)} each
                          </p>
                        </div>
                        <p className="text-xl font-bold text-gray-900">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      {/* Quantity and Remove */}
                      <div className="flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-3 py-2 hover:bg-gray-100 transition"
                          >
                            <Minus className="w-4 h-4 text-gray-600" />
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => {
                              const val = parseInt(e.target.value) || 1;
                              if (val >= 1) {
                                updateQuantity(item.id, val);
                              }
                            }}
                            className="w-12 text-center py-2 border-0 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            min="1"
                          />
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-3 py-2 hover:bg-gray-100 transition"
                          >
                            <Plus className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition flex items-center gap-2"
                        >
                          <Trash2 className="w-5 h-5" />
                          <span className="hidden sm:inline">Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue Shopping Button */}
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                <Link
                  to="/products"
                  className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2"
                >
                  <ArrowRight className="w-4 h-4 rotate-180" />
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

              {/* Summary Details */}
              <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold text-gray-900">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Shipping {totalPrice > 50 ? "(Free)" : ""}
                  </span>
                  <span className="font-semibold text-gray-900">
                    ${shippingCost.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Tax (10%)</span>
                  <span className="font-semibold text-gray-900">${tax.toFixed(2)}</span>
                </div>
              </div>

              {/* Shipping Info */}
              {totalPrice <= 50 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <p className="text-sm text-blue-800">
                    <span className="font-semibold">Free shipping:</span> Add{" "}
                    <span className="font-bold">${(50 - totalPrice).toFixed(2)}</span> more
                    to get free shipping!
                  </p>
                </div>
              )}

              {/* Total */}
              <div className="flex justify-between mb-6">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-blue-600">
                  ${finalTotal.toFixed(2)}
                </span>
              </div>

              {/* Checkout Button */}
              <Link
                to="/checkout"
                className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 text-center mb-3"
              >
                Proceed to Checkout
              </Link>

              {/* Clear Cart Button */}
              <button
                onClick={() => {
                  if (confirm("Are you sure you want to clear your cart?")) {
                    clearCart();
                  }
                }}
                className="block w-full border border-gray-300 hover:border-red-300 hover:bg-red-50 text-gray-700 hover:text-red-600 font-semibold py-3 px-4 rounded-lg transition duration-200"
              >
                Clear Cart
              </button>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span className="text-lg">🔒</span>
                <span>Secure checkout</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">📦</span>
                <span>Free shipping over $50</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">↩️</span>
                <span>30-day returns</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
