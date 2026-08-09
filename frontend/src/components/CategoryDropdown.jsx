import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import logo from '../assets/logo.svg';

// Horizontal, icon-style category dropdown matching navbar look
export default function CategoryDropdown({ value, onChange, options = [], inline = false }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const shortIcon = (label) => {
    // simple icon: first letter or two
    return label.split(' ').slice(0,2).map(w => w[0]).join('').toUpperCase();
  };

  // Inline bar mode: always visible categories nav (horizontal scroll)
  if (inline) {
    return (
      <div className="w-full bg-gray-950/95 border border-gray-800 rounded-xl px-3 py-3">
        <div className="flex items-center gap-3">
          {/* Left logo */}
          <div className="flex-shrink-0">
            <img src={logo} alt="kemp" className="w-10 h-10 rounded-full object-cover" />
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            {options.map((opt) => {
              const active = opt === value;
              return (
                <button
                  key={opt}
                  onClick={() => onChange(opt)}
                  className={`flex items-center gap-3 min-w-[110px] px-4 py-2 rounded-lg transition-all duration-200 whitespace-nowrap ${active ? 'bg-yellow-400 text-gray-900 font-semibold shadow-md' : 'bg-gray-900/20 text-gray-200 hover:bg-gray-800/60'}`}
                >
                  <img src={logo} alt={opt} className={`w-9 h-9 rounded-full object-cover ${active ? 'ring-2 ring-white' : 'opacity-90'}`} />
                  <span className="text-sm">{opt}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((s) => !s)}
        className="w-full flex items-center justify-between gap-2 px-4 py-2 bg-gray-950/90 border border-gray-700 rounded-lg text-white hover:bg-gray-900 transition"
      >
        <span className="truncate">{value}</span>
        <ChevronDown size={18} />
      </button>

      {open && (
        <div className="absolute left-0 right-0 mt-2 bg-gray-900 border border-gray-700 rounded-lg shadow-lg z-40 overflow-hidden">
                  <div className="flex gap-2 px-3 py-2 overflow-x-auto">
            {options.map((opt) => {
              const active = opt === value;
              return (
                <button
                  key={opt}
                  onClick={() => { onChange(opt); setOpen(false); }}
                  className={`flex flex-col items-center gap-1 min-w-[88px] px-3 py-2 rounded-md transform transition ${active ? 'bg-blue-600 text-white shadow-md' : 'text-white/90 hover:bg-gray-800'}`}
                >
                           <img src={logo} alt={opt} className={`w-10 h-10 rounded-full object-cover ${active ? 'ring-2 ring-white' : 'opacity-90'}`} />
                          <span className="text-xs">{opt}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
