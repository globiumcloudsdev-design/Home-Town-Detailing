"use client";
import React, { useEffect, useRef, useState } from "react";

export default function VehicleAware({ onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const options = ["SUV", "Sedan", "Truck", "Van"];

  useEffect(() => {
    function handleOutsideClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    function handleEscape(e) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("click", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="relative inline-block" ref={ref}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((s) => !s)}
        className={`relative z-40 text-gray-900 font-semibold transition px-3 py-3 rounded-md ${open ? "bg-gray-900 text-yellow-500" : ""}`}
      >
        Vehicle Detailing
      </button>

      {open && (
        <div className="absolute mt-8 right-0 z-50 min-w-[220px] rounded-md overflow-hidden border border-gray-900 bg-white/5 shadow-lg pointer-events-auto">
          {options.map((opt) => (
            <div
              key={opt}
              role="menuitem"
              tabIndex={0}
              onClick={() => { onChange?.(opt); setOpen(false); }}
              onKeyDown={(e) => { if (e.key === "Enter") { onChange?.(opt); setOpen(false); } }}
              className="px-3 py-2 cursor-pointer text-gray-900 hover:text-yellow-600 hover:bg-gray-900"
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
