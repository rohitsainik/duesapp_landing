"use client";

import React from "react";

export default function Loader() {
 return (
    <div className="flex items-center justify-center h-screen bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-white to-indigo-100 blur-3xl opacity-60" />

      <div className="relative flex items-center justify-center">
        {/* Rotating Gradient Ring */}
        <div className="w-28 h-28 rounded-full border-4 border-transparent border-t-purple-600 border-r-indigo-500 animate-spin-slow"></div>

        {/* Center Logo */}
        <span className="absolute text-2xl font-extrabold bg-gradient-to-r from-purple-700 to-indigo-700 bg-clip-text text-transparent">
          D
        </span>
      </div>

      <style jsx>{`
        .animate-spin-slow {
          animation: spin 2s linear infinite;
        }
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
