import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, LogIn, Home, GraduationCap, School, Info, Mail } from "lucide-react";

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  onApplyNowClick: () => void;
  onLoginClick: () => void;
}

import logoImg from "@/assets/logo.png";

export default function Header({
  currentPage,
  setCurrentPage,
  onApplyNowClick,
  onLoginClick,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "about", label: "About Us", icon: Info },
    { id: "colleges", label: "Colleges", icon: GraduationCap },
    { id: "schools", label: "Schools", icon: School },
    { id: "contact", label: "Contact Us", icon: Mail },
  ];

  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      id="unai-nav-header"
      className={`fixed left-1/2 -translate-x-1/2 z-40 transition-all duration-300 w-[95%] max-w-7xl border ${
        isScrolled
          ? "top-3 bg-white/90 backdrop-blur-md shadow-lg border-gray-200/50 py-2.5 text-gray-800 rounded-2xl"
          : "top-5 bg-white/60 backdrop-blur-md shadow-sm border-white/40 py-3.5 text-gray-800 rounded-2xl"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand section */}
          <div
            id="unai-logo-brand"
            className="flex flex-col items-center cursor-pointer group"
            onClick={() => handleNavClick("home")}
          >
            <div className="group-hover:scale-105 transition-transform duration-200 flex items-center justify-center">
              <img src={logoImg} alt="Logo" className="h-9 w-auto object-contain" />
            </div>
            <div className="flex flex-col text-center justify-center mt-1">
              <span className="font-rovalen font-bold italic text-[11px] tracking-[0.25em] text-blue-600 uppercase leading-none">
                Academy
              </span>
            </div>
          </div>

          {/* Desktop Navigation Linkages */}
          <nav id="desktop-nav-links" className="hidden md:flex items-center gap-2 lg:gap-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`font-semibold text-xs tracking-wide transition-all relative py-1.5 px-3 rounded-xl cursor-pointer flex items-center gap-1.5 hover:bg-blue-50/50 ${
                    isActive
                      ? "text-blue-600 bg-blue-50/70"
                      : "text-gray-600 hover:text-blue-600"
                  }`}
                >
                  <Icon className={`h-4 w-4 transition-transform duration-200 ${isActive ? "scale-110" : "group-hover:scale-110"}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop Action Buttons */}
          <div id="desktop-nav-actions" className="hidden md:flex items-center gap-3">
            <button
              id="header-btn-login"
              onClick={onLoginClick}
              className="px-3.5 py-2 text-xs font-semibold text-gray-700 hover:text-blue-600 flex items-center gap-1.5 transition-all cursor-pointer rounded-xl hover:bg-gray-50"
            >
              <LogIn className="h-4 w-4" />
              Login
            </button>
            <button
              id="header-btn-apply"
              onClick={onApplyNowClick}
              className="bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-blue-700 hover:shadow-md transition-all flex items-center gap-1.5 transform active:scale-95 cursor-pointer shadow-sm"
            >
              Apply Now
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Hamburg Trigger */}
          <div id="mobile-menu-trigger" className="md:hidden flex items-center">
            <button
              id="mobile-hamburger-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none p-1.5 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Interactive Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div
          id="mobile-dropdown"
          className="md:hidden absolute top-[calc(100%+8px)] left-0 right-0 bg-white/95 backdrop-blur-md border border-gray-200/50 shadow-xl py-4 px-4 rounded-2xl animate-fadeIn w-[98%] mx-auto"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left py-2.5 px-4 font-semibold text-sm rounded-xl transition-colors flex items-center gap-2.5 ${
                    isActive
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <hr className="border-gray-100 my-2" />
            <div className="flex flex-col gap-2">
              <button
                id="mobile-btn-login"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onLoginClick();
                }}
                className="w-full py-2.5 px-4 text-center rounded-xl border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50 flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <LogIn className="h-4.5 w-4.5" />
                Login to Portal
              </button>
              <button
                id="mobile-btn-apply"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onApplyNowClick();
                }}
                className="w-full py-2.5 px-4 text-center rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-all transform active:scale-98"
              >
                Apply Now
                <ArrowRight className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
