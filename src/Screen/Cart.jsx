import React from "react";
import Navbar from "../Components/Navbar";
import {
  Trash2,
  ShoppingBag,
  ArrowLeft,
  Star,
  Tag,
  ShieldCheck,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../Store/appSlice";
import { Link } from "react-router-dom";

const Cart = () => {
  const cartData = useSelector((state) => state.app.cart);
  const dispatch = useDispatch();
  const cartItems = Object.values(cartData);
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8 md:py-12">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-primary-600 transition-colors mb-4"
          >
            <ArrowLeft size={16} />
            Continue Shopping
          </Link>
          <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
              <ShoppingBag size={22} className="text-primary-600" />
            </div>
            Shopping Cart
            <span className="text-lg font-normal text-slate-400">
              ({cartItems.length} {cartItems.length === 1 ? "item" : "items"})
            </span>
          </h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-dashed border-slate-200 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
              <ShoppingBag size={32} className="text-slate-300" />
            </div>
            <p className="text-xl font-semibold text-slate-500 mb-2">
              Your cart is empty
            </p>
            <p className="text-sm text-slate-400 mb-6">
              Looks like you haven't added any courses yet.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary-600 text-white font-bold text-sm hover:bg-primary-500 transition-colors"
            >
              Browse Courses
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left: Item List */}
            <div className="lg:col-span-2 space-y-4 stagger-children">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-500/5 transition-all group"
                >
                  <Link to={`/course/${item.id}`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-28 h-24 md:w-36 md:h-24 object-cover rounded-xl"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link to={`/course/${item.id}`}>
                      <h3 className="font-bold text-slate-900 leading-tight hover:text-primary-600 transition-colors truncate">
                        {item.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-slate-400 mt-0.5">
                      By {item.instructor}
                    </p>
                    <div className="mt-2 flex items-center gap-3 text-sm">
                      <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-md">
                        <Star
                          size={12}
                          fill="#f59e0b"
                          className="text-amber-400"
                        />
                        <span className="font-bold text-amber-700 text-xs">
                          {item.rating}
                        </span>
                      </div>
                      <span className="text-xs text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-between shrink-0">
                    <span className="text-lg font-extrabold text-slate-900">
                      ₹{item.price}
                    </span>
                    <button
                      onClick={() => dispatch(removeFromCart({ id: item.id }))}
                      className="text-slate-300 hover:text-red-500 hover:bg-red-50 p-2 rounded-xl transition-all"
                      title="Remove from cart"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Order Summary */}
            <div className="animate-fade-in">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-20">
                <h2 className="text-lg font-extrabold text-slate-900 mb-5">
                  Order Summary
                </h2>

                <div className="space-y-3 mb-5">
                  <div className="flex justify-between text-sm text-slate-500">
                    <span>Subtotal ({cartItems.length} items)</span>
                    <span className="font-semibold text-slate-700">
                      ₹{totalPrice}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-500">
                    <span>Discount</span>
                    <span className="font-semibold text-green-600">-₹0</span>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 mb-6">
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-900">Total</span>
                    <span className="text-2xl font-extrabold text-slate-900">
                      ₹{totalPrice}
                    </span>
                  </div>
                </div>

                <button className="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-all mb-4">
                  Checkout Now
                </button>

                {/* Coupon */}
                <div className="border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">
                    <Tag size={12} />
                    Promo Code
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter coupon"
                      className="border border-slate-200 px-3 py-2 rounded-xl flex-1 text-sm outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-all"
                    />
                    <button className="bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-xl text-sm font-bold text-slate-600 transition-colors">
                      Apply
                    </button>
                  </div>
                </div>

                {/* Trust */}
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck size={14} className="text-green-500" />
                  <span>Secure checkout · 30-day money-back guarantee</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
