import React, { useState } from "react";
import { Mail, Phone, MapPin, Globe, Send, CheckCircle2, HelpCircle, GraduationCap, Building2 } from "lucide-react";
import { ContactMessage } from "../types";

export default function ContactView() {
  const [formData, setFormData] = useState<ContactMessage>({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [receiptCode, setReceiptCode] = useState("");

  // Map interactive state
  const [selectedCampusNode, setSelectedCampusNode] = useState("Central Administration Office");

  const campusNodes = [
    {
      name: "Central Administration Office",
      room: "Suite 404, Building A",
      coord: "North Quadrant",
      availability: "08:30 AM - 05:30 PM",
    },
    {
      name: "Engineering & Innovation Lab Block",
      room: "Tech Wings, Building B",
      coord: "Silicon East sector",
      availability: "09:00 AM - 08:00 PM",
    },
    {
      name: "Central Library & Research Desk",
      room: "Floors 2-3, Building C",
      coord: "South Green valley",
      availability: "Open 24 Hours",
    },
    {
      name: "Early Childhood Smart School Block",
      room: "Acoustic Playgrounds, Unit 1",
      coord: "Orchard Park zone",
      availability: "08:00 AM - 03:00 PM",
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.message) {
      alert("Please enter your name, email and message text.");
      return;
    }
    // Success simulation
    const code = "TKT-" + Math.floor(100000 + Math.random() * 900000);
    setReceiptCode(code);
    setSubmitted(true);
  };

  const handleResetForm = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
    setSubmitted(false);
  };

  return (
    <div id="contact-us-view" className="space-y-4">
      
      {/* Contact Hero Banner */}
      <section
        id="contact-hero"
        className="relative py-24 md:py-32 bg-slate-900 overflow-hidden"
      >
        <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
          <img
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200&auto=format&fit=crop"
            alt="Students on university campus"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-slate-950 mix-blend-multiply" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left space-y-4">
          <span className="text-[10px] bg-blue-500/30 text-blue-300 font-bold tracking-widest font-mono uppercase px-3 py-1 rounded-full border border-blue-500/20">
            Get in Touch
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight font-heading">
            Contact Us
          </h1>
          <p className="text-gray-300 max-w-2xl text-base font-light leading-relaxed">
            Our Central Registry is available to guide you on admissions portals, scholarship limits, joint board counseling, and institutional tieups.
          </p>
        </div>
      </section>

      {/* Main Operations Block */}
      <section id="contact-body" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Form Wrapper */}
            <div className="lg:col-span-7 bg-gray-50 border border-gray-100 p-8 rounded-2xl shadow-xs text-left">
              {submitted ? (
                <div id="contact-success-receipt" className="py-12 text-center space-y-5 animate-scaleIn">
                  <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold font-heading text-gray-900">Message Transmitted!</h3>
                    <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-gray-800">{formData.fullName}</strong>. Your inquiry has been logged in our centralized CRM platform. Here are your tracking details:
                    </p>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-5 mx-auto max-w-md text-left space-y-3 shadow-2xs">
                    <div className="flex justify-between border-b border-gray-100 pb-2">
                      <span className="text-xs text-gray-400 font-bold uppercase font-mono">Reference Ticket ID</span>
                      <span className="text-xs font-bold text-blue-600 font-mono font-bold">{receiptCode}</span>
                    </div>
                    <div className="text-xs space-y-1">
                      <p><strong className="text-gray-700 font-medium">Topic Subject:</strong> {formData.subject || "General Academic Query"}</p>
                      <p><strong className="text-gray-700 font-medium">Inquirer Email:</strong> {formData.email}</p>
                      <p><strong className="text-gray-700 font-medium font-light italic">" {formData.message} "</strong></p>
                    </div>
                  </div>

                  <p className="text-[11px] text-gray-400 font-mono">
                    An Academic Advisor from UNAI Dean of Offices will reply via your email within 24 business hours.
                  </p>

                  <button
                    id="btn-contact-reset"
                    onClick={handleResetForm}
                    className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="border-b border-gray-100 pb-3">
                    <h3 className="text-lg font-heading font-serif font-bold text-gray-900">
                      Send Secure Message
                    </h3>
                    <p className="text-xs text-gray-400">Please provide all parameters in full.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="e.g. Priyah Sharma"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="priyah.s@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 44 2675-9169"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
                        Core Subject *
                      </label>
                      <input
                        type="text"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleInputChange}
                        placeholder="e.g. Scholarship Application Deadlines"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
                      Your Detailed Message *
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Type your inquiry, specify targeted school or college branch name if any..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    id="btn-contact-submit"
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm tracking-wide shadow-sm transition flex items-center justify-center gap-2 transform active:scale-98 cursor-pointer"
                  >
                    Send Message via Registry
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Address and Interactive Map */}
            <div className="lg:col-span-5 space-y-8 text-left">
              
              {/* Info Desk Coordinates */}
              <div className="bg-slate-900 text-white rounded-2xl p-8 space-y-6 shadow-sm">
                <h3 className="font-heading font-bold text-xl text-white">
                  Corporate Advisory Office
                </h3>
                
                <div className="space-y-4">
                  <div className="flex gap-4 items-start">
                    <MapPin className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                    <div className="text-xs text-gray-300">
                      <strong className="block text-gray-200 text-sm mb-0.5">Central Campus HQ:</strong>
                      Suite 404, Academic Circle, Sector 12<br />
                      Downtown Tech Corridor, IND
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <Phone className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                    <div className="text-xs text-gray-300">
                      <strong className="block text-gray-200 text-sm mb-0.5">Support Lines:</strong>
                      +1 (555) 720-UNAI (Global Toll Free)<br />
                      +91 44 2675-9169 (Admissions desk)
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <Mail className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                    <div className="text-xs text-gray-300">
                      <strong className="block text-gray-200 text-sm mb-0.5">Inquiries:</strong>
                      dean.office@unai.academy<br />
                      scholarships@unai.academy
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <Globe className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                    <div className="text-xs text-gray-300">
                      <strong className="block text-gray-200 text-sm mb-0.5">Website Domain:</strong>
                      www.unai.academy
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Vector Map Marker Simulator */}
              <div className="border border-gray-150 rounded-2xl p-6 bg-white space-y-4">
                <div>
                  <h4 className="font-heading text-sm font-bold text-gray-800 uppercase tracking-wide">
                    Campus Network Interactive Map
                  </h4>
                  <p className="text-xs text-gray-400">Click campus hubs on our smart architectural map to preview location schedules.</p>
                </div>

                {/* SVG Visual map mock representator */}
                <div className="relative h-44 bg-blue-50/50 rounded-xl border border-blue-100 flex items-center justify-center p-3 overflow-hidden">
                  
                  {/* Visual Blueprint Vectors */}
                  <div className="absolute inset-0 z-0 pointer-events-none opacity-20 bg-[radial-gradient(#2563EB_1px,transparent_1px)] [background-size:16px_16px]" />
                  <div className="absolute top-1/2 left-0 right-0 h-0.5 border-t border-dashed border-blue-200" />
                  <div className="absolute left-1/3 top-0 bottom-0 w-0.5 border-l border-dashed border-blue-200" />

                  {/* Nodes Markers */}
                  <div className="relative z-10 w-full h-full flex flex-wrap gap-4 items-center justify-center">
                    {campusNodes.map((node) => {
                      const isActive = selectedCampusNode === node.name;
                      return (
                        <button
                          key={node.name}
                          type="button"
                          onClick={() => setSelectedCampusNode(node.name)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-xs transition-all cursor-pointer ${
                            isActive
                              ? "bg-blue-600 text-white scale-105 ring-2 ring-blue-100"
                              : "bg-white text-gray-700 hover:border-blue-400 border border-gray-200"
                          }`}
                        >
                          <Building2 className={`h-3.5 w-3.5 ${isActive ? "text-white" : "text-blue-500"}`} />
                          <span className="max-w-[120px] truncate">{node.name.split(" ")[0]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Node Details Container */}
                {selectedCampusNode && (() => {
                  const nodeObj = campusNodes.find((n) => n.name === selectedCampusNode);
                  if (!nodeObj) return null;
                  return (
                    <div className="bg-gray-50 border border-gray-100 p-3.5 rounded-xl text-left text-xs animate-slideUp">
                      <span className="font-bold text-blue-600 block mb-0.5">{nodeObj.name}</span>
                      <span className="text-gray-500 block">Location: {nodeObj.room} ({nodeObj.coord})</span>
                      <span className="text-gray-400 block font-mono text-[10px] mt-1">Available Hours: {nodeObj.availability}</span>
                    </div>
                  );
                })()}

              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
