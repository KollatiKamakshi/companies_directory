import React from 'react';

export default function CompanyTable({ companies }) {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-md border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-3 text-left text-gray-700 font-semibold">Name</th>
            <th className="p-3 text-left text-gray-700 font-semibold">Industry</th>
            <th className="p-3 text-left text-gray-700 font-semibold">Location</th>
            <th className="p-3 text-left text-gray-700 font-semibold">Employees</th>
            <th className="p-3 text-left text-gray-700 font-semibold">Website</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {companies.map(c => (
            <tr key={c.id} className="hover:bg-gray-50 transition">
              <td className="p-3 font-medium text-gray-800">{c.name}</td>
              <td className="p-3 text-gray-600">{c.industry}</td>
              <td className="p-3 text-gray-600">{c.location}</td>
              <td className="p-3 text-gray-600">{c.employees}</td>
              <td className="p-3">
                <a className="text-blue-600 hover:text-blue-800 transition" href={c.website} target="_blank" rel="noreferrer">
                  Visit
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
