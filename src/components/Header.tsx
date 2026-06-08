import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, LogIn, GraduationCap } from "lucide-react";

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  onApplyNowClick: () => void;
  onLoginClick: () => void;
}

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
    { id: "home", label: "Home" },
    { id: "colleges", label: "Colleges" },
    { id: "schools", label: "Schools" },
    { id: "about", label: "About Us" },
    { id: "contact", label: "Contact Us" },
  ];

  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      id="unai-nav-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-md py-3 text-gray-800"
          : "bg-transparent py-5 text-gray-800"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand section */}
          <div
            id="unai-logo-brand"
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => handleNavClick("home")}
          >
            <div className="bg-blue-600 text-white p-2 rounded-xl group-hover:scale-105 transition-transform duration-200 shadow-sm flex items-center justify-center">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <span className="font-heading font-bold text-xl tracking-tight text-blue-600 block">
                UNAI
              </span>
              <span className="text-[10px] tracking-widest font-mono font-bold text-gray-500 uppercase -mt-1 block">
                Academy
              </span>
            </div>
          </div>

          {/* Desktop Navigation Linkages */}
          <nav id="desktop-nav-links" className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`font-medium text-sm tracking-wide transition-colors relative py-1 rounded-md cursor-pointer ${
                  currentPage === item.id
                    ? "text-blue-600"
                    : "text-gray-600 hover:text-blue-500"
                }`}
              >
                {item.label}
                {currentPage === item.id && (
                  <span
                    id={`active-indicator-${item.id}`}
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div id="desktop-nav-actions" className="hidden md:flex items-center gap-3">
            <button
              id="header-btn-login"
              onClick={onLoginClick}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <LogIn className="h-4 w-4" />
              Login
            </button>
            <button
              id="header-btn-apply"
              onClick={onApplyNowClick}
              className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-700 hover:shadow-md transition-all flex items-center gap-1.5 transform active:scale-95 cursor-pointer"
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
              className="text-gray-700 hover:text-blue-600 focus:outline-none p-1.5"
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
          className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl py-6 px-4 animate-fadeIn"
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`text-left py-2 px-3 font-semibold text-base rounded-lg transition-colors ${
                  currentPage === item.id
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {item.label}
              </button>
            ))}
            <hr className="border-gray-100 my-2" />
            <div className="flex flex-col gap-3">
              <button
                id="mobile-btn-login"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onLoginClick();
                }}
                className="w-full py-2.5 px-4 text-center rounded-lg border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogIn className="h-4 w-4" />
                Login to Portal
              </button>
              <button
                id="mobile-btn-apply"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onApplyNowClick();
                }}
                className="w-full py-2.5 px-4 text-center rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                Apply Now
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
