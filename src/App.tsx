import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomeView from "./components/HomeView";
import CollegesView from "./components/CollegesView";
import SchoolsView from "./components/SchoolsView";
import AboutView from "./components/AboutView";
import ContactView from "./components/ContactView";
import ApplyModal from "./components/ApplyModal";
import LoginModal from "./components/LoginModal";
import DetailsModal from "./components/DetailsModal";
import { College, School } from "./types";

export default function App() {
  // Page routing
  const [currentPage, setCurrentPage] = useState<string>("home");

  // Modal display tags
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [selectedItemForDetails, setSelectedItemForDetails] = useState<College | School | null>(null);
  const [selectedItemType, setSelectedItemType] = useState<"College" | "School" | null>(null);

  // Pre-selected parameters for the Apply Now router
  const [preSelectedTypeForApply, setPreSelectedTypeForApply] = useState<"College" | "School">("College");
  const [preSelectedIdForApply, setPreSelectedIdForApply] = useState<string>("");

  // Smooth top-scroller effect on page swap
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  // Handle click on Apply Now from any child cards
  const handleApplyNowTrigger = (type: "College" | "School", id?: string) => {
    setPreSelectedTypeForApply(type);
    if (id) {
      setPreSelectedIdForApply(id);
    } else {
      setPreSelectedIdForApply("");
    }
    setIsApplyOpen(true);
  };

  // Handle open details callback
  const handleViewDetailsTrigger = (item: College | School, type: "College" | "School") => {
    setSelectedItemForDetails(item);
    setSelectedItemType(type);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white selection:bg-blue-500 selection:text-white" id="unai-academy-app-root">
      
      {/* Dynamic Navigation Header */}
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onApplyNowClick={() => handleApplyNowTrigger("College")}
        onLoginClick={() => setIsLoginOpen(true)}
      />

      {/* Main Page Sections content */}
      <main className="grow pt-10" id="unai-academy-main-body">
        {currentPage === "home" && (
          <HomeView
            setCurrentPage={setCurrentPage}
            onApplyClick={handleApplyNowTrigger}
            onViewItemDetails={handleViewDetailsTrigger}
          />
        )}
        
        {currentPage === "colleges" && (
          <CollegesView
            onApplyClick={handleApplyNowTrigger}
            onViewItemDetails={handleViewDetailsTrigger}
          />
        )}

        {currentPage === "schools" && (
          <SchoolsView
            onApplyClick={handleApplyNowTrigger}
            onViewItemDetails={handleViewDetailsTrigger}
          />
        )}

        {currentPage === "about" && <AboutView />}

        {currentPage === "contact" && <ContactView />}
      </main>

      {/* Centralized Institutional Footer */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* 1. admissions apply multi-step flow */}
      <ApplyModal
        isOpen={isApplyOpen}
        onClose={() => setIsApplyOpen(false)}
        preSelectedType={preSelectedTypeForApply}
        preSelectedId={preSelectedIdForApply}
      />

      {/* 2. sso login interface modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
      />

      {/* 3. expanded curriculum details modal */}
      <DetailsModal
        item={selectedItemForDetails}
        type={selectedItemType}
        onClose={() => {
          setSelectedItemForDetails(null);
          setSelectedItemType(null);
        }}
        onApplyClick={handleApplyNowTrigger}
      />

    </div>
  );
}
