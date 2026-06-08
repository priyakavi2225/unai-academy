import { X, Calendar, MapPin, Award, BookOpen, Star, HelpCircle, CheckCircle, ShieldCheck } from "lucide-react";
import { College, School } from "../types";

interface DetailsModalProps {
  item: College | School | null;
  type: "College" | "School" | null;
  onClose: () => void;
  onApplyClick: (type: "College" | "School", name: string) => void;
}

export default function DetailsModal({
  item,
  type,
  onClose,
  onApplyClick,
}: DetailsModalProps) {
  if (!item || !type) return null;

  return (
    <div
      id="details-modal-wrapper"
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs"
    >
      <div
        id="details-modal-container"
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-scaleIn"
      >
        {/* Large Decorative Top Banner with Image */}
        <div className="relative h-60 bg-blue-900 text-white overflow-hidden shrink-0">
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/45 to-transparent flex flex-col justify-end p-6 md:p-8">
            <div className="flex gap-2 mb-2 items-center">
              <span className="bg-blue-600 text-white font-mono font-bold text-[10px] tracking-widest px-2.5 py-1 rounded-full uppercase">
                {type} Member
              </span>
              <span className="bg-amber-400 text-amber-950 font-mono font-bold text-[10px] tracking-widest px-2.5 py-1 rounded-full uppercase flex items-center gap-1">
                <Star className="h-3 w-3 fill-amber-950" />
                {item.rating} Rating
              </span>
            </div>
            <h3 className="font-heading font-bold text-2xl md:text-3xl tracking-tight text-white drop-shadow-md">
              {item.name}
            </h3>
            <p className="text-gray-200 text-sm mt-1 max-w-xl font-medium drop-shadow-sm line-clamp-2">
              {item.shortDescription}
            </p>
          </div>
          <button
            id="details-modal-close-btn"
            onClick={onClose}
            className="absolute top-4 right-4 bg-gray-950/60 text-white hover:bg-gray-950/80 p-2 rounded-full transition-all cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Dynamic Brochure Sections */}
        <div className="p-6 md:p-8 overflow-y-auto max-h-[60vh] space-y-6">
          
          {/* Detailed Paragraph */}
          <div>
            <h4 className="text-xs uppercase font-bold text-gray-400 tracking-widest font-mono mb-2 flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-blue-500" />
              Institutional Heritage & Mission
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed text-justify">
              {item.longDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Quick stats and properties */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-bold text-gray-400 tracking-widest font-mono border-b border-gray-100 pb-1 flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-blue-500" />
                Key Specifications
              </h4>

              <div className="space-y-3">
                <div className="flex gap-3 items-center text-sm text-gray-700">
                  <Calendar className="h-4.5 w-4.5 text-blue-500 shrink-0" />
                  <div>
                    <span className="font-semibold block text-xs text-gray-400 uppercase">Established</span>
                    <span className="font-semibold text-gray-800">{item.establishmentYear} (Registered Academic Body)</span>
                  </div>
                </div>

                <div className="flex gap-3 items-center text-sm text-gray-700">
                  <MapPin className="h-4.5 w-4.5 text-blue-500 shrink-0" />
                  <div>
                    <span className="font-semibold block text-xs text-gray-400 uppercase">Campus Location</span>
                    <span className="font-semibold text-gray-800">{item.location}</span>
                  </div>
                </div>

                {"curriculum" in item && (
                  <div className="flex gap-3 items-center text-sm text-gray-700">
                    <BookOpen className="h-4.5 w-4.5 text-blue-500 shrink-0" />
                    <div>
                      <span className="font-semibold block text-xs text-gray-400 uppercase">Affiliation / Curriculum</span>
                      <span className="font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md text-[11px] uppercase tracking-wider font-mono">
                        {item.curriculum} Standards
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* List of active study modules & courses */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase font-bold text-gray-400 tracking-widest font-mono border-b border-gray-100 pb-1 flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-blue-500" />
                Programs & Grade Options
              </h4>
              <ul className="space-y-1.5">
                {("programsOffered" in item ? item.programsOffered : (item as School).programs).map((prog) => (
                  <li key={prog} className="text-xs text-gray-700 flex items-center gap-2 font-medium">
                    <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    {prog}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Educational Facilities Grid */}
          <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
            <h4 className="text-xs uppercase font-bold text-gray-700 tracking-widest font-mono flex items-center gap-1.5">
              <HelpCircle className="h-3.5 w-3.5 text-blue-600" />
              World-Class Infrastructure & Facilities
            </h4>
            <div className="flex flex-wrap gap-2 pt-1">
              {item.facilities.map((fac) => (
                <span
                  key={fac}
                  className="bg-white border border-gray-200 text-gray-700 rounded-lg px-3 py-1.5 text-xs font-semibold shadow-2xs hover:border-blue-400 transition-colors"
                >
                  {fac}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Bottom Actions */}
        <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3 shrink-0">
          <button
            id="details-btn-dismiss"
            onClick={onClose}
            className="flex-1 py-3 text-center border border-gray-200 rounded-xl text-sm font-semibold hover:bg-white text-gray-700 transition-all cursor-pointer"
          >
            Close Brochure
          </button>
          <button
            id="details-btn-apply-direct"
            onClick={() => {
              onClose();
              onApplyClick(type, item.name);
            }}
            className="flex-1 py-3 text-center bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 shadow-sm transition-all transform active:scale-95 cursor-pointer"
          >
            Enlist & Apply Now
          </button>
        </div>

      </div>
    </div>
  );
}
