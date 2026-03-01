import React from "react";
import Navbar from "../Components/Navbar";
import ProductGrid from "../Components/ProductGrid";
import { Link } from "react-router-dom";
import { Rocket, TrendingUp, Users, ArrowRight } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-surface-dark via-primary-900 to-surface-dark">
        {/* Decorative Blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent-500/15 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24">
          <div className="max-w-2xl animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-primary-200 text-sm font-medium mb-6">
              <Rocket size={14} />
              <span>Level up your tech career</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              Learn from the{" "}
              <span className="bg-gradient-to-r from-primary-300 to-accent-400 bg-clip-text text-transparent">
                best minds
              </span>{" "}
              in tech
            </h1>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Discover top-rated courses in web development, data science, AI,
              and more. Start your learning journey today.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#courses"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-500 text-white font-bold hover:bg-primary-400 shadow-lg shadow-primary-500/30 transition-all hover:shadow-primary-500/50"
              >
                Browse Courses
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-md mt-14 animate-fade-in-up">
            <div className="text-center">
              <div className="text-2xl font-extrabold text-white">500+</div>
              <div className="text-xs text-slate-400 mt-0.5">Courses</div>
            </div>
            <div className="text-center border-x border-white/10">
              <div className="text-2xl font-extrabold text-white">50K+</div>
              <div className="text-xs text-slate-400 mt-0.5">Students</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-extrabold text-white">4.8</div>
              <div className="text-xs text-slate-400 mt-0.5">Avg Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses">
        <ProductGrid />
      </section>

      {/* Footer */}
      <footer className="bg-surface-dark text-slate-400 text-center py-8 text-sm">
        <p>&copy; 2026 GeeksCart. Built with ❤️ for learners.</p>
      </footer>
    </div>
  );
};

export default Home;
