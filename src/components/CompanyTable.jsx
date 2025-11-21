import React from "react";
import useCompanies from "../context/useCompanies";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";

export default function CompanyTable({ companies }) {
  const { sortField, sortOrder, setSortField, setSortOrder } = useCompanies();

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const arrow = (field) => {
    if (sortField !== field) return "↕";
    return sortOrder === "asc" ? "↑" : "↓";
  };

  const rowVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-md border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th
              className="p-3 text-left text-gray-700 font-semibold cursor-pointer select-none"
              onClick={() => handleSort("name")}
            >
              Name {arrow("name")}
            </th>
            <th
              className="p-3 text-left text-gray-700 font-semibold cursor-pointer select-none"
              onClick={() => handleSort("industry")}
            >
              Industry {arrow("industry")}
            </th>
            <th
              className="p-3 text-left text-gray-700 font-semibold cursor-pointer select-none"
              onClick={() => handleSort("location")}
            >
              Location {arrow("location")}
            </th>
            <th
              className="p-3 text-left text-gray-700 font-semibold cursor-pointer select-none"
              onClick={() => handleSort("employees")}
            >
              Employees {arrow("employees")}
            </th>
            <th className="p-3 text-left text-gray-700 font-semibold">Website</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          <AnimatePresence>
            {companies.map((c) => (
              <motion.tr
                key={c.id}
                variants={rowVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="hover:bg-gray-50 transition"
              >
                <td className="p-3 font-medium text-gray-800">{c.name}</td>
                <td className="p-3 text-gray-600">{c.industry}</td>
                <td className="p-3 text-gray-600">{c.location}</td>
                <td className="p-3 text-gray-600">{c.employees}</td>
                <td className="p-3">
                  <a
                    className="text-blue-600 hover:text-blue-800 transition"
                    href={c.website}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit
                  </a>
                </td>
              </motion.tr>
            ))}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );
}
