import React from "react";
import Navbar from "../Components/Navbar";
import { useParams, Link } from "react-router-dom";
import {
  Star,
  CheckCircle,
  Globe,
  Calendar,
  Heart,
  ShoppingCart,
  ArrowLeft,
  Users,
  Clock,
  Award,
  Shield,
} from "lucide-react";
import {
  useGetCourseData,
  useIsProductInCart,
  useIsProductInWishlist,
} from "../Hooks";
import { useDispatch } from "react-redux";
import {
  addToCart,
  removeFromCart,
  addToWishlist,
  removeFromWishlist,
} from "../Store/appSlice";

const Course = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const allCourseData = useGetCourseData();
  const courseData = allCourseData.find((data) => data.id == id);
  const isCourseInCart = useIsProductInCart(id);
  const isCourseInWishlist = useIsProductInWishlist(id);

  const handleAddToCart = () => {
    if (isCourseInCart) {
      dispatch(removeFromCart(courseData));
    } else {
      dispatch(addToCart(courseData));
    }
  };

  const handleWishlist = () => {
    if (isCourseInWishlist) {
      dispatch(removeFromWishlist(courseData));
    } else {
      dispatch(addToWishlist(courseData));
    }
  };

  if (!courseData) {
    return (
      <div className="min-h-screen bg-surface">
        <Navbar />
        <div className="flex items-center justify-center py-32">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
              <Clock size={28} className="text-slate-300" />
            </div>
            <p className="text-lg font-semibold text-slate-500">
              Loading course...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-surface-dark via-primary-900 to-surface-dark-alt overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary-500/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-10 md:py-16">
          {/* Back Button */}
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={16} />
            Back to Courses
          </Link>

          <div className="grid md:grid-cols-3 gap-8 items-start">
            {/* Left: Course Info */}
            <div className="md:col-span-2 animate-fade-in-up">
              <span className="inline-block px-3 py-1 rounded-lg bg-primary-500/20 text-primary-200 text-xs font-bold uppercase tracking-wider mb-4">
                {courseData.category}
              </span>

              <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4">
                {courseData.title}
              </h1>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                {courseData.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-sm mb-4">
                <div className="flex items-center gap-1.5 bg-amber-500/20 px-3 py-1 rounded-lg">
                  <Star size={14} fill="#fbbf24" className="text-amber-400" />
                  <span className="font-bold text-amber-300">
                    {courseData.rating}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Users size={14} />
                  <span>{courseData.studentsEnrolled} students</span>
                </div>
                <span className="text-slate-400">
                  Created by{" "}
                  <span className="text-primary-300 font-medium">
                    {courseData.instructor}
                  </span>
                </span>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                {courseData.lastUpdated && (
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    <span>Updated {courseData.lastUpdated}</span>
                  </div>
                )}
                {courseData.language && (
                  <div className="flex items-center gap-1.5">
                    <Globe size={14} />
                    <span>{courseData.language}</span>
                  </div>
                )}
                {courseData.duration && (
                  <div className="flex items-center gap-1.5">
                    <Clock size={14} />
                    <span>{courseData.duration}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Action Card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden animate-fade-in-up">
              <img
                src={courseData.image}
                alt={courseData.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                {courseData.originalPrice && (
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg text-slate-400 line-through">
                      ₹{courseData.originalPrice}
                    </span>
                    <span className="text-sm font-bold text-white bg-green-500 px-3 py-1 rounded-lg">
                      {courseData.discount}% OFF
                    </span>
                  </div>
                )}
                <div className="text-3xl font-extrabold text-slate-900 mb-5">
                  ₹{courseData.price}
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    onClick={handleAddToCart}
                    className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                      isCourseInCart
                        ? "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100"
                        : "bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40"
                    }`}
                  >
                    <ShoppingCart size={18} />
                    {isCourseInCart ? "Remove from Cart" : "Add to Cart"}
                  </button>
                  <button
                    onClick={handleWishlist}
                    className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all ${
                      isCourseInWishlist
                        ? "bg-pink-50 text-pink-600 border-pink-200 hover:bg-pink-100"
                        : "border-slate-200 text-slate-700 hover:border-primary-300 hover:text-primary-600"
                    }`}
                  >
                    <Heart
                      size={18}
                      fill={isCourseInWishlist ? "currentColor" : "none"}
                    />
                    {isCourseInWishlist
                      ? "Remove from Wishlist"
                      : "Add to Wishlist"}
                  </button>
                </div>

                {/* Trust Badges */}
                <div className="mt-5 pt-5 border-t border-slate-100 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Shield size={14} className="text-green-500" />
                    <span>30-Day Money-Back Guarantee</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Award size={14} className="text-primary-500" />
                    <span>Certificate of Completion</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {/* What you'll learn */}
          {courseData.learnings && courseData.learnings.length > 0 && (
            <div className="bg-white border border-slate-200 p-6 rounded-2xl animate-fade-in">
              <h2 className="text-xl font-extrabold text-slate-900 mb-4">
                What you'll learn
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {courseData.learnings.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex gap-2.5 text-sm text-slate-600"
                  >
                    <CheckCircle
                      size={18}
                      className="text-green-500 shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Prerequisites */}
          {courseData.prerequisites && courseData.prerequisites.length > 0 && (
            <div className="animate-fade-in">
              <h2 className="text-xl font-extrabold text-slate-900 mb-3">
                Prerequisites
              </h2>
              <ul className="space-y-2">
                {courseData.prerequisites.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0 mt-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Course Description Fallback */}
          {(!courseData.learnings || courseData.learnings.length === 0) &&
            (!courseData.prerequisites ||
              courseData.prerequisites.length === 0) && (
              <div className="bg-white border border-slate-200 p-6 rounded-2xl animate-fade-in">
                <h2 className="text-xl font-extrabold text-slate-900 mb-4">
                  About this Course
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  {courseData.description}
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="bg-primary-50 p-4 rounded-xl text-center">
                    <div className="text-2xl font-extrabold text-primary-700">
                      {courseData.rating} ★
                    </div>
                    <div className="text-xs text-primary-500 mt-1">
                      Course Rating
                    </div>
                  </div>
                  <div className="bg-amber-50 p-4 rounded-xl text-center">
                    <div className="text-2xl font-extrabold text-amber-700">
                      {courseData.studentsEnrolled}
                    </div>
                    <div className="text-xs text-amber-500 mt-1">Students</div>
                  </div>
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Course;
