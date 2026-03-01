import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Heart, GraduationCap, Sparkles } from "lucide-react";
import { useSelector } from "react-redux";

const Navbar = () => {
  const location = useLocation();
  const cartCount = Object.keys(useSelector((s) => s.app.cart)).length;
  const wishlistCount = Object.keys(useSelector((s) => s.app.wishlist)).length;

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 glass animate-slide-down">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/25 group-hover:shadow-primary-500/40 transition-shadow">
              <GraduationCap size={22} className="text-white" />
            </div>
            <Sparkles
              size={12}
              className="absolute -top-1 -right-1 text-accent-400"
            />
          </div>
          <span className="text-xl font-extrabold tracking-tight">
            <span className="gradient-text">Geeks</span>
            <span className="text-slate-800">Cart</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              isActive("/")
                ? "bg-primary-50 text-primary-700"
                : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
            }`}
          >
            Courses
          </Link>

          <Link
            to="/wishlist"
            className={`relative flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              isActive("/wishlist")
                ? "bg-pink-50 text-pink-600"
                : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
            }`}
          >
            <Heart size={18} />
            <span className="hidden sm:inline">Wishlist</span>
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 flex items-center justify-center px-1 rounded-full bg-gradient-to-r from-pink-500 to-accent-500 text-white text-[11px] font-bold shadow-lg">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            className={`relative flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              isActive("/cart")
                ? "bg-primary-50 text-primary-700"
                : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
            }`}
          >
            <ShoppingCart size={18} />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 flex items-center justify-center px-1 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white text-[11px] font-bold shadow-lg">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
