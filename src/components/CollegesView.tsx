import { useState } from "react";
import { Search, MapPin, Calendar, Award, Star, BookOpen, GraduationCap } from "lucide-react";
import { COLLEGES } from "../data";
import { College } from "../types";

interface CollegesViewProps {
  onApplyClick: (type: "College", id?: string) => void;
  onViewItemDetails: (item: College, type: "College") => void;
}

export default function CollegesView({
  onApplyClick,
  onViewItemDetails,
}: CollegesViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Engineering", "Arts & Science", "Management", "Technology"];

  const filteredColleges = COLLEGES.filter((college) => {
    // Filter by Category
    const matchesCategory = activeCategory === "All" || college.category === activeCategory;
    
    // Filter by Search Query (name, description, location, or programs)
    const matchesSearch =
      college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      college.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      college.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      college.programsOffered.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div id="colleges-view" className="space-y-4">
      
      {/* Hero Banner Section */}
      <section
        id="colleges-hero"
        className="relative py-24 md:py-32 bg-slate-900 overflow-hidden"
      >
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
          <img
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop"
            alt="University campus"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-slate-950 mix-blend-multiply" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left space-y-4">
          <span className="text-[10px] bg-blue-500/30 text-blue-300 font-bold tracking-widest font-mono uppercase px-3 py-1 rounded-full border border-blue-500/20">
            Higher Education Alliance
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight font-heading">
            Explore Our Colleges
          </h1>
          <p className="text-gray-300 max-w-2xl text-base font-light leading-relaxed">
            UNAI Academy partners with key accredited colleges offering premium science, tech, humanities and executive business options. Ensure your professional credentials with leading modern faculties.
          </p>
        </div>
      </section>

      {/* Database Filter Portal */}
      <section id="colleges-portfolio" className="py-16 bg-white min-h-[500px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Filtering operations panel */}
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 flex flex-col md:flex-row gap-5 justify-between items-center shadow-xs">
            
            {/* Search Box */}
            <div className="relative w-full md:max-w-xs">
              <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search majors, locations..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white outline-none text-sm transition-all"
              />
            </div>

            {/* Category tabs */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  id={`btn-college-filter-${cat.replace(/\s+/g, "-")}`}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4.5 py-2.5 rounded-xl text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer ${
                    activeCategory === cat
                      ? "bg-blue-600 text-white shadow-xs"
                      : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>

          {/* Results Summary and Count */}
          <div className="text-left text-xs font-mono font-medium text-gray-400">
            SHOWING {filteredColleges.length} AFFILIATED COLLEGE{filteredColleges.length !== 1 && "S"} MATCHING CRITERIA
          </div>

          {/* College Cards Grid */}
          {filteredColleges.length === 0 ? (
            <div className="text-center py-16 border rounded-2xl border-dashed border-gray-200 bg-gray-50/50">
              <GraduationCap className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <h3 className="font-heading font-medium text-lg text-gray-800">No Matching Colleges</h3>
              <p className="text-xs text-gray-500 mt-1">Try resetting filters or checking program keyword spellings.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredColleges.map((college) => (
                <div
                  key={college.id}
                  id={`college-ledger-card-${college.id}`}
                  className="group bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col md:flex-row justify-between"
                >
                  {/* Left: Image decoration */}
                  <div className="md:w-2/5 relative min-h-[220px] bg-gray-100">
                    <img
                      src={college.image}
                      alt={college.name}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-3 left-3 bg-blue-600 text-white px-3 py-1 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase shadow-sm">
                      {college.category}
                    </span>
                  </div>

                  {/* Right: Info and detail elements */}
                  <div className="md:w-3/5 p-6 flex flex-col justify-between text-left space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-gray-400">
                          <Calendar className="h-3.5 w-3.5 text-blue-500" />
                          Est. {college.establishmentYear}
                        </span>
                        <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-970 text-xs font-mono font-bold px-2 py-0.5 rounded-full">
                          <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                          {college.rating}
                        </span>
                      </div>

                      <h3 className="font-heading font-bold text-xl text-gray-900 group-hover:text-blue-600 transition-colors">
                        {college.name}
                      </h3>

                      <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                        <MapPin className="h-4 w-4 shrink-0 text-blue-500" />
                        <span>{college.location}</span>
                      </div>

                      <p className="text-xs text-gray-500 leading-relaxed font-light line-clamp-3">
                        {college.longDescription}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-gray-50">
                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono">
                        Primary Programs
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {college.programsOffered.slice(0, 3).map((prog) => (
                          <span
                            key={prog}
                            className="bg-blue-50/50 border border-blue-100 text-blue-700 rounded-lg px-2 py-1 text-[10px] font-medium"
                          >
                            {prog}
                          </span>
                        ))}
                        {college.programsOffered.length > 3 && (
                          <span className="bg-gray-100 text-gray-600 rounded-lg px-2 py-1 text-[10px] font-mono font-bold">
                            +{college.programsOffered.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2.5 pt-4">
                      <button
                        id={`btn-col-ledger-details-${college.id}`}
                        onClick={() => onViewItemDetails(college, "College")}
                        className="flex-1 py-2.5 rounded-xl border border-gray-200 hover:border-blue-500 hover:text-blue-600 text-xs font-semibold text-gray-700 transition-all cursor-pointer"
                      >
                        View Brochure
                      </button>
                      <button
                        id={`btn-col-ledger-apply-${college.id}`}
                        onClick={() => onApplyClick("College", college.id)}
                        className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all transform active:scale-95 cursor-pointer"
                      >
                        Enlist Now
                      </button>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
