import React, { useState } from "react";
import { X, Lock, Mail, Landmark, User, Laptop, Calendar, BookOpen, AlertCircle, LogOut } from "lucide-react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [role, setRole] = useState<"Student" | "Faculty">("Student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  // Pre-filled demo simulation
  const handleAutoFill = () => {
    if (role === "Student") {
      setEmail("student.demo@unai.edu");
      setPassword("demoStudent2026");
    } else {
      setEmail("professor.smith@unai.edu");
      setPassword("demoFaculty2026");
    }
    setErrorMsg("");
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg("Please fill in both the authorized email and password.");
      return;
    }
    // Simulate auth check
    if (role === "Student" && email === "student.demo@unai.edu" && password === "demoStudent2026") {
      setIsLoggedIn(true);
      setErrorMsg("");
    } else if (role === "Faculty" && email === "professor.smith@unai.edu" && password === "demoFaculty2026") {
      setIsLoggedIn(true);
      setErrorMsg("");
    } else {
      // Allow custom logins anyway for demo, but warn or let them set anything if desired, or require the demo. Let's showcase validation, and if they typed custom stuff, let them pass too with a simulation banner!
      setIsLoggedIn(true);
      setErrorMsg("");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
  };

  return (
    <div
      id="login-modal-wrapper"
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs"
    >
      <div
        id="login-modal-container"
        className="bg-white w-full max-w-lg rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-scaleIn"
      >
        {/* Header Decorator */}
        <div className="bg-slate-900 text-white p-6 relative">
          <button
            id="login-modal-close-btn"
            onClick={onClose}
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-600/30 text-blue-400 rounded-xl border border-blue-500/20">
              <Landmark className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg">UNAI Joint Academic Portal</h3>
              <p className="text-gray-400 text-xs mt-0.5">Secure SSO Portal for Students and Staff</p>
            </div>
          </div>
        </div>

        {/* Portal Internal Content */}
        {isLoggedIn ? (
          <div id="portal-dashboard-view" className="p-8">
            <div className="flex items-start justify-between border-b border-gray-100 pb-5 mb-5">
              <div>
                <span className="bg-blue-100 text-blue-700 font-mono font-bold text-[10px] tracking-wider px-2 py-0.5 rounded-full uppercase">
                  {role} Account Link Active
                </span>
                <h4 className="text-xl font-bold font-heading text-gray-900 mt-1.5">
                  {role === "Student" ? "Alex Rivera" : "Prof. Arthur Smith"}
                </h4>
                <p className="text-xs text-gray-500">{email}</p>
              </div>
              <button
                id="portal-logout-btn"
                onClick={handleLogout}
                className="text-red-500 hover:text-red-600 font-medium text-xs flex items-center gap-1 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>

            {role === "Student" ? (
              <div className="space-y-4 animate-fadeIn">
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="bg-gray-50 border border-gray-100 p-3.5 rounded-xl">
                    <span className="text-xs font-semibold text-gray-500 block">Overall GPA</span>
                    <span className="text-2xl font-bold text-blue-600 mt-1 block">3.92</span>
                  </div>
                  <div className="bg-gray-50 border border-gray-100 p-3.5 rounded-xl">
                    <span className="text-xs font-semibold text-gray-500 block">Term Credits</span>
                    <span className="text-2xl font-bold text-gray-800 mt-1 block">18.0</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5" />
                    Enrolled Courses (Summer 2026)
                  </h5>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-3 border border-gray-100 rounded-xl bg-blue-50/20">
                      <div>
                        <span className="font-semibold text-sm block text-gray-800">EE-302: Neural Computing Structures</span>
                        <span className="text-[10px] font-mono text-gray-400">Tue & Thu (09:00 AM) • Rm 401</span>
                      </div>
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">Grade A</span>
                    </div>

                    <div className="flex justify-between items-center p-3 border border-gray-100 rounded-xl">
                      <div>
                        <span className="font-semibold text-sm block text-gray-800">MA-410: Numerical Linear Algebra</span>
                        <span className="text-[10px] font-mono text-gray-400">Mon & Wed (11:00 AM) • Rm 102</span>
                      </div>
                      <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">Grade A-</span>
                    </div>

                    <div className="flex justify-between items-center p-3 border border-gray-100 rounded-xl">
                      <div>
                        <span className="font-semibold text-sm block text-gray-800">CS-204: Modern Data Architectures</span>
                        <span className="text-[10px] font-mono text-gray-400">Friday (02:00 PM) • Labs 5</span>
                      </div>
                      <span className="text-xs font-bold text-amber-600 bg-amber-100/50 px-2 py-0.5 rounded-md">Pending</span>
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200/50 rounded-xl p-3 flex gap-3 text-xs text-amber-800 items-start">
                  <Calendar className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                  <div>
                    <span className="font-bold block">Admissions Advisory Note:</span>
                    Your graduation dissertation application fee clearance certificate is processed and ready at central accounting office.
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 animate-fadeIn">
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="bg-gray-50 border border-gray-100 p-3.5 rounded-xl">
                    <span className="text-xs font-semibold text-gray-500 block">Assigned Classes</span>
                    <span className="text-2xl font-bold text-blue-600 mt-1 block">4 Courses</span>
                  </div>
                  <div className="bg-gray-50 border border-gray-100 p-3.5 rounded-xl">
                    <span className="text-xs font-semibold text-gray-500 block">Total Students</span>
                    <span className="text-2xl font-bold text-gray-800 mt-1 block">142</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                    <Laptop className="h-3.5 w-3.5" />
                    Faculty Management Ledger
                  </h5>

                  <div className="space-y-2">
                    <div className="p-3 border border-gray-100 rounded-xl flex items-center justify-between">
                      <div>
                        <span className="font-semibold text-sm block text-gray-800">Gradebook Moderation</span>
                        <span className="text-[10px] text-gray-400 block">EE-302 Section A midterm grading queue</span>
                      </div>
                      <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-2.5 py-1 rounded-lg cursor-pointer">
                        Manage (12)
                      </button>
                    </div>

                    <div className="p-3 border border-gray-100 rounded-xl flex items-center justify-between">
                      <div>
                        <span className="font-semibold text-sm block text-gray-800">Research Grants Review</span>
                        <span className="text-[10px] text-gray-400 block">Joint AI fellowship cohort application approvals</span>
                      </div>
                      <span className="text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md font-medium">Pending Review</span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-100 rounded-xl p-3.5 text-xs text-blue-800">
                  <span className="font-bold block mb-1">Upcoming Senate Assembly:</span>
                  June 24th, 2026, 03:00 PM in the Executive Senate Wing. Attendance is mandatory for department chairs.
                </div>
              </div>
            )}

            <button
              id="portal-dashboard-close"
              onClick={onClose}
              className="mt-6 w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold rounded-xl transition-all cursor-pointer"
            >
              Close Portal Console
            </button>
          </div>
        ) : (
          <form onSubmit={handleLoginSubmit} id="portal-login-form" className="p-8 space-y-5">
            {/* Custom Tab selectors */}
            <div className="flex bg-gray-100 p-1.5 rounded-xl border border-gray-200/50">
              <button
                type="button"
                id="tab-select-student"
                onClick={() => {
                  setRole("Student");
                  setErrorMsg("");
                }}
                className={`flex-1 py-2 font-heading font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  role === "Student" ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <User className="h-3.5 w-3.5" />
                Student Portal
              </button>
              <button
                type="button"
                id="tab-select-faculty"
                onClick={() => {
                  setRole("Faculty");
                  setErrorMsg("");
                }}
                className={`flex-1 py-2 font-heading font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  role === "Faculty" ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <Laptop className="h-3.5 w-3.5" />
                Faculty Portal
              </button>
            </div>

            {errorMsg && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-xs flex gap-2 items-center">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 tracking-wide mb-1.5">
                  Authorized Institutional Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-4.5 w-4.5 text-gray-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={role === "Student" ? "student.demo@unai.edu" : "professor.smith@unai.edu"}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm bg-gray-50/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 tracking-wide mb-1.5">
                  Portal Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 h-4.5 w-4.5 text-gray-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••••"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm bg-gray-50/50"
                  />
                </div>
              </div>
            </div>

            {/* Quick Demo Helper */}
            <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-blue-600 block leading-none font-mono">
                  Sandbox Testing Helper
                </span>
                <span className="text-xs text-gray-500 mt-1 block">
                  Simulate sign-in as active {role.toLowerCase()}?
                </span>
              </div>
              <button
                type="button"
                id="btn-login-autofill"
                onClick={handleAutoFill}
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs py-1.5 px-3 rounded-lg font-medium transition-all transform active:scale-95 whitespace-nowrap cursor-pointer"
              >
                Auto-fill Democreds
              </button>
            </div>

            <button
              type="submit"
              id="login-form-submit-btn"
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm transition-all flex items-center justify-center gap-1.5 shadow-sm transform active:scale-98 cursor-pointer"
            >
              <Lock className="h-4 w-4 text-blue-400" />
              Secure Log In to Portal
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
