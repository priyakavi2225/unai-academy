import React, { useState } from "react";
import { X, Check, ArrowRight, ArrowLeft, Send, Sparkles } from "lucide-react";
import { COLLEGES, SCHOOLS } from "../data";
import { ApplicationForm } from "../types";

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedType?: "College" | "School";
  preSelectedId?: string;
}

export default function ApplyModal({
  isOpen,
  onClose,
  preSelectedType = "College",
  preSelectedId = "",
}: ApplyModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<ApplicationForm>({
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "Male",
    institutionType: preSelectedType,
    selectedInstitution: preSelectedId || (preSelectedType === "College" ? COLLEGES[0].name : SCHOOLS[0].name),
    program: "",
    prevQualification: "",
    statement: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [trackingId, setTrackingId] = useState("");

  if (!isOpen) return null;

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Reset program when institution type swaps to default
    if (name === "institutionType") {
      const defaultInst = value === "College" ? COLLEGES[0].name : SCHOOLS[0].name;
      setFormData((prev) => ({
        ...prev,
        institutionType: value as "College" | "School",
        selectedInstitution: defaultInst,
        program: "",
      }));
    }
  };

  const getInstitutionList = () => {
    if (formData.institutionType === "College") {
      return COLLEGES.map((c) => c.name);
    }
    return SCHOOLS.map((s) => s.name);
  };

  const getProgramList = () => {
    if (formData.institutionType === "College") {
      const col = COLLEGES.find((c) => c.name === formData.selectedInstitution);
      return col ? col.programsOffered : ["General Academic"];
    } else {
      const sch = SCHOOLS.find((s) => s.name === formData.selectedInstitution);
      return sch ? sch.programs : ["General Academic"];
    }
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.fullName || !formData.email || !formData.phone) {
        alert("Please fill in all personal details.");
        return;
      }
    }
    if (step === 2) {
      if (!formData.selectedInstitution) {
        alert("Please select a target institution.");
        return;
      }
    }
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.prevQualification || !formData.statement) {
      alert("Please provide your qualification details & brief statement.");
      return;
    }
    // Success simulation
    const code = "UNAI-" + Math.floor(100000 + Math.random() * 900000);
    setTrackingId(code);
    setSubmitted(true);
  };

  const handleCloseAndReset = () => {
    setStep(1);
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      id="apply-modal-wrapper"
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs"
    >
      <div
        id="apply-modal-container"
        className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-scaleIn transition-all"
      >
        {/* Banner header decoration */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 py-6 px-8 text-white relative">
          <button
            id="apply-modal-close-btn"
            onClick={handleCloseAndReset}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors p-1"
          >
            <X className="h-6 w-6" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-xl">
              <Sparkles className="h-5 w-5 text-blue-100" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-heading">Admissions Application</h2>
              <p className="text-xs text-blue-100 mt-1">UNAI Academy Joint Portal — Term of 2026</p>
            </div>
          </div>

          {!submitted && (
            <div className="flex items-center gap-2 mt-5">
              {[1, 2, 3].map((num) => (
                <div key={num} className="flex-1 flex items-center gap-1.5">
                  <div
                    className={`h-2 rounded-full flex-1 transition-all duration-300 ${
                      step >= num ? "bg-white" : "bg-white/30"
                    }`}
                  />
                  <span className="text-[10px] font-medium font-mono text-white/90">
                    Step {num}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-8 overflow-y-auto max-h-[75vh]">
          {submitted ? (
            <div id="apply-success-view" className="text-center py-6 flex flex-col items-center">
              <div className="h-16 w-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-5 border border-emerald-100">
                <Check className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 font-heading">Application Submitted!</h3>
              <p className="text-gray-500 max-w-md mx-auto mt-2 text-sm leading-relaxed">
                Thank you, <strong className="text-gray-800">{formData.fullName}</strong>. Your pre-enrollment application has been successfully transmitted to the Admissions Department of <strong>{formData.selectedInstitution}</strong>.
              </p>

              <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-5 my-6 w-full max-w-md">
                <div className="text-[11px] font-bold text-blue-600 uppercase tracking-widest font-mono">
                  Your Application Portal Code
                </div>
                <div className="text-2xl font-mono font-bold text-gray-800 mt-1 tracking-wider">
                  {trackingId}
                </div>
                <div className="flex gap-4 justify-center items-center mt-4 pt-4 border-t border-blue-100/50 text-xs text-gray-600">
                  <div>
                    <span className="font-semibold block">Target Course:</span>
                    <span>{formData.program || "General Program"}</span>
                  </div>
                  <div className="w-px h-6 bg-gray-200" />
                  <div>
                    <span className="font-semibold block">Academic Base:</span>
                    <span>{formData.institutionType} Route</span>
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-gray-400 max-w-sm mt-3 font-mono">
                Status: Under Review • A dedicated Admissions Mentor will reach out via {formData.email} or {formData.phone} within 48 business hours.
              </div>

              <button
                id="apply-success-close-btn"
                onClick={handleCloseAndReset}
                className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-blue-700 hover:shadow-md transition-all cursor-pointer"
              >
                Close Application Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 1 && (
                <div id="apply-step-1" className="space-y-5 animate-slideUp">
                  <div className="border-b border-gray-100 pb-3">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-blue-600 font-mono">
                      Step 1: Contact Details
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">Please share your standard contact coordinates.</p>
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
                        onChange={handleTextChange}
                        placeholder="e.g. Johnathan Doe"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm transition-all"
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
                        onChange={handleTextChange}
                        placeholder="john.doe@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleTextChange}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
                        Date of Birth
                      </label>
                      <input
                        type="date"
                        name="dob"
                        value={formData.dob}
                        onChange={handleTextChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
                      Gender Identity
                    </label>
                    <div className="flex gap-4">
                      {["Male", "Female", "Prefer Not to Say"].map((item) => (
                        <label key={item} className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                          <input
                            type="radio"
                            name="gender"
                            value={item}
                            checked={formData.gender === item}
                            onChange={handleTextChange}
                            className="text-blue-600 focus:ring-blue-500"
                          />
                          <span>{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div id="apply-step-2" className="space-y-5 animate-slideUp">
                  <div className="border-b border-gray-100 pb-3">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-blue-600 font-mono">
                      Step 2: Educational Platform Selection
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">Determine whether you seek school or college enrollment.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      id="opt-inst-college"
                      onClick={() => setFormData(p => ({ ...p, institutionType: "College", selectedInstitution: COLLEGES[0].name, program: "" }))}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        formData.institutionType === "College"
                          ? "border-blue-500 bg-blue-50/50 ring-1 ring-blue-500"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <span className="block font-bold text-sm text-gray-900 font-heading">College Pathway</span>
                      <span className="text-xs text-gray-500 mt-1 block">Higher academic degrees, professional MBAs & Engineering.</span>
                    </button>
                    <button
                      type="button"
                      id="opt-inst-school"
                      onClick={() => setFormData(p => ({ ...p, institutionType: "School", selectedInstitution: SCHOOLS[0].name, program: "" }))}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        formData.institutionType === "School"
                          ? "border-blue-500 bg-blue-50/50 ring-1 ring-blue-500"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <span className="block font-bold text-sm text-gray-900 font-heading">School Pathway</span>
                      <span className="text-xs text-gray-500 mt-1 block">Pre-K, Primary, STEM labs, or High School Board route.</span>
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
                      Select Institution *
                    </label>
                    <select
                      name="selectedInstitution"
                      value={formData.selectedInstitution}
                      onChange={handleTextChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm bg-white"
                    >
                      {getInstitutionList().map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
                      Proposed Major / Class Grade *
                    </label>
                    <select
                      name="program"
                      value={formData.program}
                      onChange={handleTextChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm bg-white"
                    >
                      <option value="">-- Choose Course/Grade Offer --</option>
                      {getProgramList().map((prog) => (
                        <option key={prog} value={prog}>
                          {prog}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div id="apply-step-3" className="space-y-5 animate-slideUp">
                  <div className="border-b border-gray-100 pb-3">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-blue-600 font-mono">
                      Step 3: Background & Intent
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">Tell us about your background and motivation.</p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
                      Prior Academic Grade & Qualification *
                    </label>
                    <input
                      type="text"
                      name="prevQualification"
                      required
                      value={formData.prevQualification}
                      onChange={handleTextChange}
                      placeholder="e.g. GPA 3.9 / Class 10 Board 95% / High School Graduate"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
                      Statement of Purpose (Why UNAI Academy?) *
                    </label>
                    <textarea
                      name="statement"
                      rows={4}
                      required
                      value={formData.statement}
                      onChange={handleTextChange}
                      placeholder="Briefly state your academic aspirations and reason for taking this step..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm transition-all resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Action Operations Navigation Foot */}
              <div className="flex justify-between items-center pt-4 border-t border-gray-100 mt-6">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50 flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 hover:shadow-md transition-all flex items-center gap-1.5 ml-auto cursor-pointer"
                  >
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="bg-emerald-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-emerald-700 hover:shadow-md transition-all flex items-center gap-1.5 ml-auto cursor-pointer"
                  >
                    Submit Application
                    <Send className="h-4 w-4" />
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
