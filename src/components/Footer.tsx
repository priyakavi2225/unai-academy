import React, { useState } from "react";
import { GraduationCap, Facebook, Instagram, Linkedin, Youtube, Send, CheckCircle2 } from "lucide-react";

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="unai-footer" className="bg-slate-900 text-gray-400 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 border-b border-slate-800 pb-12 mb-10">
          
          {/* Logo & Description */}
          <div className="md:col-span-1 space-y-4">
            <div
              id="footer-logo-brand"
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => handleNavClick("home")}
            >
              <div className="bg-blue-600 text-white p-2 rounded-xl group-hover:scale-105 transition-transform duration-200">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <span className="font-heading font-bold text-xl text-white block">
                  UNAI
                </span>
                <span className="text-[10px] tracking-widest font-mono font-bold text-gray-500 uppercase -mt-1 block">
                  Academy
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed font-light mt-4">
              "Empowering Education, Inspiring Futures." UNAI Academy serves as the primary educational alliance connecting elite secondary schools and premier colleges under one trustworthy digital ecosystem.
            </p>
          </div>

          {/* Quick-links */}
          <div className="space-y-4">
            <h4 className="text-white font-heading font-semibold tracking-wide text-sm">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400 font-medium font-mono">
              {[
                { id: "home", label: "Home Base" },
                { id: "colleges", label: "Colleges Portfolio" },
                { id: "schools", label: "Schools Directory" },
                { id: "about", label: "About Alliance" },
                { id: "contact", label: "Contact Registry" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className="hover:text-blue-400 transition-colors cursor-pointer text-left focus:outline-none"
                  >
                    → {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Details */}
          <div className="space-y-4">
            <h4 className="text-white font-heading font-semibold tracking-wide text-sm">
              Global Headquarters
            </h4>
            <div className="space-y-2.5 text-xs text-gray-400 leading-relaxed">
              <p>
                <strong className="text-gray-300">Central Campus:</strong><br />
                Suite 404, Academic Circle, Sector 12<br />
                Downtown Tech Corridor, IND
              </p>
              <p>
                <strong className="text-gray-300 font-medium">Hotlines:</strong><br />
                +1 (555) 720-UNAI • +91 44 2675-9169
              </p>
              <p>
                <strong className="text-gray-300 font-medium">Web Mail:</strong><br />
                dean.office@unai.academy
              </p>
            </div>
          </div>

          {/* Newsletter subscription module */}
          <div className="space-y-4">
            <h4 className="text-white font-heading font-semibold tracking-wide text-sm">
              Newsletter Subscription
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Receive updates on joint entrance portals, admission deadlines, smart scholarship programs, and campus symposiums.
            </p>
            
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  disabled={subscribed}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full bg-slate-950 border border-slate-800 text-gray-200 pl-4 pr-12 py-2.5 rounded-xl text-xs focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
                <button
                  type="submit"
                  disabled={subscribed}
                  className="absolute right-1 top-1 bottom-1 px-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
              {subscribed && (
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs mt-1 animate-slideUp font-medium">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Successfully Subscribed!</span>
                </div>
              )}
            </form>

            <div className="pt-2">
              <span className="text-xs text-gray-500 block mb-2">Connect globally:</span>
              <div className="flex gap-3">
                {[
                  { icon: Facebook, href: "https://facebook.com" },
                  { icon: Instagram, href: "https://instagram.com" },
                  { icon: Linkedin, href: "https://linkedin.com" },
                  { icon: Youtube, href: "https://youtube.com" },
                ].map((social, i) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={i}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-8 w-8 rounded-lg bg-slate-950 hover:bg-blue-600 hover:text-white border border-slate-800 flex items-center justify-center transition-all text-gray-400"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

        {/* Footer bottom metadata */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-gray-500 gap-4">
          <p>© 2026 UNAI Academy. All Rights Reserved. Empowering Education, Inspiring Futures.</p>
          <div className="flex gap-4 font-mono text-[10px]">
            <a href="#unai-footer" className="hover:text-blue-400">Terms of Alliance</a>
            <span>•</span>
            <a href="#unai-footer" className="hover:text-blue-400">Information Disclosure</a>
            <span>•</span>
            <a href="#unai-footer" className="hover:text-blue-400">Privacy Charter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
