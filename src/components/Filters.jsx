// src/components/Filters.jsx
import React from 'react';
import useCompanies from '../context/useCompanies';

export default function Filters({ pageSize, setPageSize }) {
  const {
    search, setSearch,
    industry, setIndustry,
    location, setLocation,
    sortOrder, setSortOrder,
    industries, locations
  } = useCompanies();

  return (
    <div className="bg-white p-5 rounded-lg shadow-md mb-6 border border-gray-200">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search company name..."
          className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
        />

        <select
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 transition"
        >
          {industries.map(i => <option key={i} value={i}>{i}</option>)}
        </select>

        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 transition"
        >
          {locations.map(l => <option key={l} value={l}>{l}</option>)}
        </select>

        <div className="flex gap-2">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="flex-1 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 transition"
          >
            <option value="asc">Sort: Name A→Z</option>
            <option value="desc">Sort: Name Z→A</option>
          </select>

          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            className="flex-1 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 transition"
          >
            <option value={5}>5 / page</option>
            <option value={10}>10 / page</option>
            <option value={25}>25 / page</option>
          </select>
        </div>
      </div>
    </div>
  );
}
