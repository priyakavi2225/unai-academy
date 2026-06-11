import { useState, useEffect } from "react";
import {
  GraduationCap,
  Book,
  Laptop,
  Award,
  Users,
  Globe,
  BookOpen,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  MapPin,
  Calendar
} from "lucide-react";
import { COLLEGES, SCHOOLS, TESTIMONIALS, GALLERY_ITEMS, WHY_CHOOSE_US, STATS } from "../data";
import { College, School } from "../types";
import ColorBends from "./ColorBends";
import Iridescence from "./Iridescence";

interface HomeViewProps {
  setCurrentPage: (page: string) => void;
  onApplyClick: (type: "College" | "School", id?: string) => void;
  onViewItemDetails: (item: College | School, type: "College" | "School") => void;
}

export default function HomeView({
  setCurrentPage,
  onApplyClick,
  onViewItemDetails,
}: HomeViewProps) {
  // Testimonial Carousel state
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Gallery filter state
  const [galleryFilter, setGalleryFilter] = useState<"All" | "College" | "School" | "Library" | "Lab">("All");

  // Statistics state (animated counters)
  const [counterValues, setCounterValues] = useState<number[]>([0, 0, 0, 0]);

  // Autoplay Testimonial Carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Simple statistics count-up state simulation on mount
  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 40;
    const intervalTime = duration / steps;
    let stepCount = 0;

    const timer = setInterval(() => {
      stepCount++;
      setCounterValues(
        STATS.map((stat) => {
          const target = stat.value;
          const current = Math.floor((target / steps) * stepCount);
          return current >= target ? target : current;
        })
      );

      if (stepCount >= steps) {
        setCounterValues(STATS.map((s) => s.value));
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  // Carousel handlers
  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const filteredGallery = GALLERY_ITEMS.filter((item) => {
    if (galleryFilter === "All") return true;
    return item.category === galleryFilter;
  });

  return (
    <div id="home-view" className="space-y-4">
      
      {/* 1. HERO SECTION - CLEAN AND SPACIOUS DISPLAY */}
      <section
        id="hero-banner"
        className="relative pt-44 pb-36 md:pt-56 md:pb-48 overflow-hidden bg-white"
      >
        {/* Iridescence Backdrop - UNAI Blue & White Theme */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Iridescence
            color={[0.11, 0.3, 0.85]} // UNAI blue base color
            mouseReact={true}
            amplitude={0.15}
            speed={0.5}
            className="w-full h-full"
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="flex flex-col items-center justify-center space-y-10">
            
            {/* Descriptive Content side */}
            <div className="space-y-8 flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold uppercase tracking-wider font-mono">
                <span className="h-2 w-2 rounded-full bg-blue-600 animate-ping" />
                Admission Window Open • Session 2026-27
              </div>
              
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-heading bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent tracking-[0.15em] sm:tracking-[0.2em] leading-none max-w-4xl uppercase pb-2">
                UNAI
                <span className="block mt-2 sm:mt-4">ACADEMY</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed max-w-2xl mt-2">
                Connecting schools and colleges through a unified ecosystem of academic excellence, interactive smart curriculums, and career pathways. Empowering education, inspiring futures.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center w-full sm:w-auto">
                <button
                  id="hero-explore-colleges"
                  onClick={() => {
                    setCurrentPage("colleges");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="bg-blue-600 text-white px-8 py-3.5 rounded-2xl font-semibold text-base hover:bg-blue-700 hover:shadow-lg transition-all flex items-center justify-center gap-2 transform active:scale-98 cursor-pointer"
                >
                  Explore Colleges Portfolio
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button
                  id="hero-explore-schools"
                  onClick={() => {
                    setCurrentPage("schools");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="bg-white border-2 border-blue-100 text-blue-600 px-8 py-3.5 rounded-2xl font-semibold text-base hover:border-blue-600 hover:bg-blue-50/50 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Explore Schools Directory
                </button>
              </div>

              {/* Minimal Trust Indicator badges */}
              <div className="pt-8 border-t border-gray-100 flex flex-wrap justify-center gap-6 text-xs text-gray-500 font-mono font-medium w-full">
                <span className="flex items-center gap-1.5">
                  ✓ Global Synergy
                </span>
                <span className="flex items-center gap-1.5">
                  ✓ STEM-Centric Smart Labs
                </span>
                <span className="flex items-center gap-1.5">
                  ✓ Verified Placements
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. STATS OVERVIEW SECTION */}
      <section id="stats-section" className="bg-slate-900 text-white py-12 relative z-10 -mt-8 mx-4 md:mx-10 rounded-3xl shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map((stat, i) => (
              <div key={i} className="space-y-1">
                <div className="text-3xl md:text-5xl font-heading font-bold text-blue-400">
                  {counterValues[i]}
                  {stat.suffix}
                </div>
                <div className="text-xs md:text-sm text-gray-400 font-mono font-medium tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED COLLEGES SECTION */}
      <section id="featured-colleges" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="text-left space-y-3">
              <span className="text-xs font-bold tracking-widest text-blue-600 uppercase font-mono">
                Higher Education Portfolio
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900">
                Featured Colleges
              </h2>
              <p className="text-gray-500 max-w-xl text-sm leading-relaxed">
                Connect directly with premium tech, business management, liberal arts and advanced research colleges authorized under the UNAI alliance.
              </p>
            </div>
            
            <button
              id="view-all-colleges-btn"
              onClick={() => {
                setCurrentPage("colleges");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="mt-4 md:mt-0 text-blue-600 hover:text-blue-700 font-bold text-sm tracking-wide flex items-center gap-1 cursor-pointer"
            >
              Browse All Partner Colleges
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {COLLEGES.map((college) => (
              <div
                key={college.id}
                id={`college-card-${college.id}`}
                className="group bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                      src={college.image}
                      alt={college.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-blue-600 px-3 py-1 rounded-full text-[10px] font-bold font-mono tracking-wider uppercase shadow-xs">
                      {college.category}
                    </div>
                  </div>
                  
                  <div className="p-5 text-left space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                      <MapPin className="h-3.5 w-3.5 text-blue-500" />
                      <span className="line-clamp-1">{college.location}</span>
                    </div>
                    
                    <h3 className="font-heading font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                      {college.name}
                    </h3>
                    
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                      {college.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 flex gap-2">
                  <button
                    id={`btn-college-details-${college.id}`}
                    onClick={() => onViewItemDetails(college, "College")}
                    className="flex-1 py-2 rounded-xl text-center border border-gray-200 hover:border-blue-500 hover:text-blue-600 text-xs font-semibold text-gray-700 transition-all cursor-pointer"
                  >
                    View Details
                  </button>
                  <button
                    id={`btn-college-apply-${college.id}`}
                    onClick={() => onApplyClick("College", college.id)}
                    className="flex-1 py-2 rounded-xl text-center bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 shadow-sm transition-all cursor-pointer"
                  >
                    Quick Apply
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. FEATURED SCHOOLS SECTION */}
      <section id="featured-schools" className="py-20 bg-gray-50/50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="text-left space-y-3">
              <span className="text-xs font-bold tracking-widest text-blue-600 uppercase font-mono">
                Foundational Education Excellence
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900">
                Featured Schools
              </h2>
              <p className="text-gray-500 max-w-xl text-sm leading-relaxed">
                Empower your child's initial milestones through elite secondary academies, Montessori centers, and International smart schools.
              </p>
            </div>
            
            <button
              id="view-all-schools-btn"
              onClick={() => {
                setCurrentPage("schools");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="mt-4 md:mt-0 text-blue-600 hover:text-blue-700 font-bold text-sm tracking-wide flex items-center gap-1 cursor-pointer"
            >
              Browse All Partner Schools
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SCHOOLS.map((school) => (
              <div
                key={school.id}
                id={`school-card-${school.id}`}
                className="group bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                      src={school.image}
                      alt={school.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-blue-600 px-3 py-1 rounded-full text-[10px] font-bold font-mono tracking-wider uppercase shadow-xs">
                      {school.type}
                    </div>
                  </div>
                  
                  <div className="p-5 text-left space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                      <Calendar className="h-3.5 w-3.5 text-blue-500" />
                      <span>Standard: {school.curriculum} Board</span>
                    </div>
                    
                    <h3 className="font-heading font-bold text-base text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                      {school.name}
                    </h3>
                    
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                      {school.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 flex gap-2">
                  <button
                    id={`btn-school-details-${school.id}`}
                    onClick={() => onViewItemDetails(school, "School")}
                    className="flex-1 py-2 rounded-xl text-center border border-gray-200 hover:border-blue-500 hover:text-blue-600 text-xs font-semibold text-gray-700 transition-all cursor-pointer"
                  >
                    Learn More
                  </button>
                  <button
                    id={`btn-school-apply-${school.id}`}
                    onClick={() => onApplyClick("School", school.id)}
                    className="flex-1 py-2 rounded-xl text-center bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 shadow-sm transition-all cursor-pointer"
                  >
                    Quick Apply
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. WHY CHOOSE UNAI ACADEMY SECTION */}
      <section id="why-choose-us" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-widest text-blue-600 uppercase font-mono block">
              Core Institutional Pillars
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900">
              Why Choose UNAI Academy?
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Our streamlined network is built purely to provide elite educational resources, secure admissions linkages, and continuous support across the entire developmental trajectory.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WHY_CHOOSE_US.map((item, idx) => {
              return (
                <div
                  key={idx}
                  id={`why-choose-card-${idx}`}
                  className="p-6 bg-white border border-gray-100 rounded-2xl hover:border-blue-500 hover:shadow-lg hover:scale-[1.02] transition-all duration-300 text-left space-y-3"
                >
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-12 h-12 flex items-center justify-center">
                    {/* Render matching Lucide icon dynamically */}
                    {item.iconName === "GraduationCap" && <GraduationCap className="h-6 w-6" />}
                    {item.iconName === "BookOpen" && <BookOpen className="h-6 w-6" />}
                    {item.iconName === "Laptop" && <Laptop className="h-6 w-6" />}
                    {item.iconName === "Users" && <Users className="h-6 w-6" />}
                    {item.iconName === "Globe" && <Globe className="h-6 w-6" />}
                    {item.iconName === "Award" && <Award className="h-6 w-6" />}
                  </div>
                  <h3 className="font-heading font-bold text-lg text-gray-900">{item.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 6. TESTIMONIALS SLIDING CAROUSEL */}
      <section id="testimonials" className="py-20 bg-blue-50/40 border-y border-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
          
          <div className="space-y-3">
            <span className="text-xs font-bold tracking-widest text-blue-600 uppercase font-mono block">
              Success Verification
            </span>
            <h2 className="text-3xl font-bold font-heading text-gray-900">
              Student Success Stories
            </h2>
          </div>

          {/* Testimonial Active Slider container */}
          <div className="relative bg-white border border-blue-50 p-8 md:p-12 rounded-2xl shadow-xl space-y-6">
            
            {/* Nav Arrows */}
            <button
              id="slider-nav-prev"
              onClick={handlePrevTestimonial}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-gray-50 border border-gray-100 rounded-full text-gray-600 hover:text-blue-600 hover:bg-white cursor-pointer hover:shadow-xs transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              id="slider-nav-next"
              onClick={handleNextTestimonial}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-gray-50 border border-gray-100 rounded-full text-gray-600 hover:text-blue-600 hover:bg-white cursor-pointer hover:shadow-xs transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Testimonial content block */}
            <div className="space-y-4 max-w-2xl mx-auto animate-fadeIn">
              <div className="flex justify-center gap-1">
                {[...Array(TESTIMONIALS[activeTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 text-amber-400 fill-amber-400" />
                ))}
              </div>

              <blockquote className="text-base md:text-lg text-gray-700 italic font-medium leading-relaxed">
                "{TESTIMONIALS[activeTestimonial].feedback}"
              </blockquote>

              <div className="flex items-center justify-center gap-3 pt-4">
                <img
                  src={TESTIMONIALS[activeTestimonial].image}
                  alt={TESTIMONIALS[activeTestimonial].name}
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 rounded-full object-cover border border-gray-200"
                />
                <div className="text-left">
                  <span className="font-heading font-bold text-sm text-gray-900 block leading-tight">
                    {TESTIMONIALS[activeTestimonial].name}
                  </span>
                  <span className="text-xs text-gray-500 font-medium">
                    {TESTIMONIALS[activeTestimonial].role} • {TESTIMONIALS[activeTestimonial].institution}
                  </span>
                </div>
              </div>
            </div>

            {/* Pagination Bullet indicators */}
            <div className="flex justify-center gap-1.5 pt-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  id={`slider-bullet-${i}`}
                  onClick={() => setActiveTestimonial(i)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeTestimonial === i ? "w-6 bg-blue-600" : "w-2 bg-gray-200 hover:bg-gray-300"
                  }`}
                />
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* 7. CAMPUS GALLERY (MASONRY LAYOUT) */}
      <section id="campus-gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-bold tracking-widest text-blue-600 uppercase font-mono block">
              Vibrant Student Life
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900">
              Campus Galleries
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
              Explore dynamic classroom layouts, active research centers, libraries, and physical sports complexes authorized inside our academic network.
            </p>
          </div>

          {/* Gallery filtering hooks */}
          <div className="flex flex-wrap justify-center gap-2 border-b border-gray-100 pb-6 max-w-xl mx-auto">
            {(["All", "College", "School", "Library", "Lab"] as const).map((cat) => (
              <button
                key={cat}
                id={`btn-gallery-filter-${cat}`}
                onClick={() => setGalleryFilter(cat)}
                className={`px-4 py-2 text-xs font-bold font-mono tracking-wider uppercase rounded-xl transition-all cursor-pointer ${
                  galleryFilter === cat
                    ? "bg-blue-600 text-white shadow-xs"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry image grids */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                id={`gallery-item-${item.id}`}
                className="group relative rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 aspect-4/3 bg-gray-100"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5 text-left">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-blue-400 font-mono">
                    {item.category} Area
                  </span>
                  <h4 className="text-white font-heading font-bold text-sm mt-1">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
