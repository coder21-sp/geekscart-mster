import { Link } from "react-router-dom";
import { Star, User, Heart, ArrowRight } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToWishlist, removeFromWishlist } from "../Store/appSlice";
import { useIsProductInWishlist } from "../Hooks";

const CourseCard = ({ course }) => {
  const dispatch = useDispatch();
  const isWishlisted = useIsProductInWishlist(String(course.id));

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      dispatch(removeFromWishlist(course));
    } else {
      dispatch(addToWishlist(course));
    }
  };

  return (
    <Link
      to={`/course/${course.id}`}
      className="group bg-white rounded-2xl overflow-hidden flex flex-col border border-slate-200/80 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300 hover:-translate-y-1"
    >
      {/* Course Image */}
      <div className="relative overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-md ${
            isWishlisted
              ? "bg-pink-500 text-white"
              : "bg-white/90 backdrop-blur-sm text-slate-500 hover:text-pink-500 hover:bg-white"
          }`}
        >
          <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        {/* Category Badge */}
        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-sm text-[11px] font-bold uppercase tracking-wider text-primary-700">
          {course.category}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        {/* Title */}
        <h3 className="font-bold text-slate-900 leading-snug mb-2 line-clamp-2 group-hover:text-primary-700 transition-colors">
          {course.title}
        </h3>

        {/* Instructor */}
        <div className="flex items-center gap-1.5 text-sm text-slate-400 mb-3">
          <User size={14} />
          <span>{course.instructor}</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-md">
            <Star size={13} fill="#f59e0b" className="text-amber-400" />
            <span className="text-sm font-bold text-amber-700">
              {course.rating}
            </span>
          </div>
          <span className="text-xs text-slate-400">
            ({course.studentsEnrolled} students)
          </span>
        </div>

        {/* Price and Action */}
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
          <div>
            {course.originalPrice && (
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm text-slate-400 line-through">
                  ₹{course.originalPrice}
                </span>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">
                  {course.discount}% OFF
                </span>
              </div>
            )}
            <span className="text-2xl font-extrabold text-slate-900">
              ₹{course.price}
            </span>
          </div>
          <span className="flex items-center gap-1 text-sm font-semibold text-primary-600 group-hover:gap-2 transition-all">
            Explore
            <ArrowRight size={16} />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
