import React, { useState, useMemo } from "react";
import CourseCard from "./CourseCard";
import { useGetCourseData } from "../Hooks";
import { Search, SlidersHorizontal, BookOpen } from "lucide-react";

const ProductGrid = () => {
  const courseData = useGetCourseData();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    if (!courseData || courseData.length === 0) return ["All"];
    const cats = [...new Set(courseData.map((c) => c.category))];
    return ["All", ...cats];
  }, [courseData]);

  const filteredCourses = useMemo(() => {
    if (!courseData) return [];
    return courseData.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || course.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [courseData, searchTerm, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 animate-fade-in">
        <div>
          <div className="flex items-center gap-2 text-primary-600 text-sm font-semibold mb-1">
            <BookOpen size={16} />
            <span>COURSE CATALOG</span>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900">
            Explore Courses
          </h2>
          <p className="text-slate-500 mt-1">
            {filteredCourses.length} courses available
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search courses or instructors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-all"
          />
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 animate-fade-in">
        <SlidersHorizontal size={16} className="text-slate-400 shrink-0" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? "bg-primary-600 text-white shadow-md shadow-primary-500/25"
                : "bg-white text-slate-600 border border-slate-200 hover:border-primary-300 hover:text-primary-600"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-20 animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
            <Search size={32} className="text-slate-300" />
          </div>
          <p className="text-lg font-semibold text-slate-500">
            No courses found
          </p>
          <p className="text-sm text-slate-400 mt-1">
            Try adjusting your search or filter
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 stagger-children">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
