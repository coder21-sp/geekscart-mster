import React from "react";
import Navbar from "../Components/Navbar";
import {
  Trash2,
  ShoppingCart,
  HeartOff,
  Heart,
  ArrowLeft,
  Star,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromWishlist,
  addToCart,
  removeFromCart,
} from "../Store/appSlice";
import { Link } from "react-router-dom";

const Wishlist = () => {
  const dispatch = useDispatch();
  const wishlistData = useSelector((state) => state.app.wishlist);
  const cartData = useSelector((state) => state.app.cart);
  const wishlistItems = Object.values(wishlistData);

  const isInCart = (id) => Object.keys(cartData).includes(String(id));

  const handleMoveToCart = (item) => {
    if (!isInCart(item.id)) {
      dispatch(addToCart(item));
    }
    dispatch(removeFromWishlist(item));
  };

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
            <div className="w-10 h-10 rounded-xl bg-pink-50 flex items-center justify-center">
              <Heart size={22} className="text-pink-500" />
            </div>
            My Wishlist
            <span className="text-lg font-normal text-slate-400">
              ({wishlistItems.length}{" "}
              {wishlistItems.length === 1 ? "item" : "items"})
            </span>
          </h1>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-dashed border-slate-200 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-pink-50 flex items-center justify-center mx-auto mb-4">
              <HeartOff size={32} className="text-pink-300" />
            </div>
            <p className="text-xl font-semibold text-slate-500 mb-2">
              Your wishlist is empty
            </p>
            <p className="text-sm text-slate-400 mb-6">
              Save courses you love for later.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary-600 text-white font-bold text-sm hover:bg-primary-500 transition-colors"
            >
              Browse Courses
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 stagger-children">
            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden flex flex-col border border-slate-200/80 hover:border-pink-200 hover:shadow-xl hover:shadow-pink-500/10 transition-all duration-300 hover:-translate-y-1 group"
              >
                {/* Image Section */}
                <div className="relative overflow-hidden">
                  <Link to={`/course/${item.id}`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </Link>

                  {/* Remove Button */}
                  <button
                    onClick={() => dispatch(removeFromWishlist(item))}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm text-slate-400 hover:text-red-500 hover:bg-red-50 flex items-center justify-center shadow-md transition-all"
                    title="Remove from Wishlist"
                  >
                    <Trash2 size={16} />
                  </button>

                  {/* Category Badge */}
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-sm text-[11px] font-bold uppercase tracking-wider text-pink-600">
                    {item.category}
                  </span>
                </div>

                {/* Content Section */}
                <div className="p-5 flex flex-col flex-grow">
                  <Link to={`/course/${item.id}`}>
                    <h3 className="font-bold text-slate-900 leading-snug mb-2 line-clamp-2 group-hover:text-primary-700 transition-colors">
                      {item.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-slate-400 mb-3 font-medium">
                    By {item.instructor}
                  </p>

                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xl font-extrabold text-slate-900">
                      ${item.price}
                    </span>
                    <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-md">
                      <Star
                        size={12}
                        fill="#f59e0b"
                        className="text-amber-400"
                      />
                      <span className="text-xs font-bold text-amber-700">
                        {item.rating}
                      </span>
                    </div>
                  </div>

                  {/* Move to Cart Button */}
                  <button
                    onClick={() => handleMoveToCart(item)}
                    className="mt-auto w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-md shadow-primary-500/20 hover:shadow-primary-500/40 transition-all"
                  >
                    <ShoppingCart size={16} />
                    <span>
                      {isInCart(item.id) ? "Already in Cart" : "Move to Cart"}
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
