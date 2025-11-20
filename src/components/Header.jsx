// src/components/Header.jsx
import React from 'react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md">
      <div className="max-w-6xl mx-auto p-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white drop-shadow-sm">
            Companies Directory
          </h1>
          <p className="text-sm md:text-base text-gray-200 mt-1">
            Browse and filter companies — Frontend Developer Assessment
          </p>
        </div>
        <div className="text-sm text-gray-200">
          Built with React + TailwindCSS
        </div>
      </div>
    </header>
  );
}
