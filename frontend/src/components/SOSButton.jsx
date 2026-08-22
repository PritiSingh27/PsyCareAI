import React, { useState } from "react";
import { AlertOctagon, Phone, ShieldAlert, LifeBuoy, MapPin, X, Info } from "lucide-react";

function SOSButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating SOS Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-extrabold px-5 py-3.5 rounded-full shadow-lg shadow-red-600/30 hover:scale-105 transition-all text-sm border-2 border-red-400 dark:border-red-500 cursor-pointer"
      >
        <AlertOctagon size={16} className="animate-spin-slow" />
        <span>SOS</span>
      </button>

      {/* SOS Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-[28px] w-full max-w-lg shadow-2xl overflow-hidden border border-red-100 dark:border-red-950/50 flex flex-col theme-transition text-left animate-fadeIn">
            
            {/* Header */}
            <div className="bg-gradient-to-r from-red-600 to-rose-700 p-6 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShieldAlert size={26} />
                <div>
                  <h3 className="font-extrabold text-lg tracking-tight">Crisis Support Center</h3>
                  <p className="text-xs text-red-100/90 font-medium">You are not alone. Immediate support is available.</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white/10 rounded-full transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6 overflow-y-auto max-h-[70vh]">
              
              {/* Quick Dial Alerts */}
              <div className="space-y-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Quick Alerts</span>
                <div className="grid grid-cols-2 gap-4">
                  <a
                    href="tel:+1234567890"
                    className="flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-700 dark:text-red-400 px-4 py-3.5 rounded-2xl font-bold transition-all text-xs"
                  >
                    <Phone size={14} />
                    Call Family
                  </a>
                  <a
                    href="tel:102"
                    className="flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-700 dark:text-red-400 px-4 py-3.5 rounded-2xl font-bold transition-all text-xs"
                  >
                    <Phone size={14} />
                    Call Ambulance
                  </a>
                </div>
              </div>

              {/* National Helplines */}
              <div className="space-y-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">National Support Helplines</span>
                
                <div className="bg-slate-50 dark:bg-white/[0.02] p-5 rounded-2xl border border-slate-200/60 dark:border-white/[0.06] space-y-4">
                  <div className="flex items-start gap-3">
                    <LifeBuoy className="text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" size={18} />
                    <div className="space-y-2">
                      <h4 className="font-bold text-sm text-slate-800 dark:text-white">Tele-MANAS Helpline</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">Government of India 24/7 national mental health digital helpline.</p>
                      <a
                        href="tel:14416"
                        className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-3.5 py-2 rounded-lg shadow-sm cursor-pointer"
                      >
                        <Phone size={12} />
                        <span>Dial 14416 / 1800-891-4416</span>
                      </a>
                    </div>
                  </div>

                  <div className="h-px bg-slate-200 dark:bg-white/[0.06]" />

                  <div className="flex items-start gap-3">
                    <LifeBuoy className="text-purple-600 dark:text-purple-400 mt-0.5 shrink-0" size={18} />
                    <div className="space-y-2">
                      <h4 className="font-bold text-sm text-slate-800 dark:text-white">National Suicide Prevention (988)</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">Free, confidential 24/7 safety and crisis helpline.</p>
                      <a
                        href="tel:988"
                        className="inline-flex items-center gap-1.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-3.5 py-2 rounded-lg shadow-sm cursor-pointer"
                      >
                        <Phone size={12} />
                        <span>Call 988</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Nearby Hospitals */}
              <div className="space-y-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Emergency Psychiatric Care</span>
                <div className="bg-slate-50 dark:bg-white/[0.02] p-5 rounded-2xl border border-slate-200/60 dark:border-white/[0.06] flex items-start gap-3">
                  <MapPin className="text-red-500 mt-0.5 shrink-0" size={18} />
                  <div className="space-y-2">
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white">Locate psychiatric ER facilities</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">Map emergency healthcare hubs in your current area.</p>
                    <button
                      onClick={() => window.open("https://www.google.com/maps/search/psychiatric+hospital+near+me", "_blank")}
                      className="bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-65 text-white font-bold text-xs px-4 py-2 rounded-xl cursor-pointer transition"
                    >
                      Search Nearby Maps
                    </button>
                  </div>
                </div>
              </div>

              {/* Grounding Exercise */}
              <div className="bg-indigo-500/10 border border-indigo-200/20 dark:border-indigo-900/30 p-5 rounded-2xl flex gap-3">
                <Info className="text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" size={18} />
                <div className="space-y-1">
                  <h4 className="font-bold text-xs text-indigo-800 dark:text-indigo-300 uppercase tracking-wider">Quick Grounding Tip</h4>
                  <p className="text-xs text-indigo-700/90 dark:text-indigo-400/90 leading-relaxed font-medium">
                    Anchor yourself with the 5-4-3-2-1 rule: name 5 things you see, 4 you feel, 3 you hear, 2 you smell, and 1 you taste. Take deep, slow belly breaths.
                  </p>
                </div>
              </div>

            </div>

            {/* Footer */}
            <div className="bg-slate-50 dark:bg-white/[0.02] p-4 text-center border-t border-slate-100 dark:border-white/[0.06]">
              <button
                onClick={() => setIsOpen(false)}
                className="text-xs font-bold text-slate-550 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer transition-colors"
              >
                Close Panel
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default SOSButton;
