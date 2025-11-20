// src/components/CompanyCard.jsx
import React from 'react';

export default function CompanyCard({ company }) {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-5 hover:shadow-lg transition">
      <h3 className="font-bold text-lg text-gray-800">{company.name}</h3>
      <p className="text-gray-500 mt-1 text-sm">{company.industry} • {company.location}</p>
      <p className="mt-2 text-gray-700 text-sm">Employees: <span className="font-medium">{company.employees}</span></p>
      <a
        href={company.website}
        target="_blank"
        rel="noreferrer"
        className="inline-block mt-3 text-blue-600 font-medium hover:text-blue-800 transition"
      >
        Visit Website
      </a>
    </div>
  );
}
