// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function CompanyCard({ company }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="p-4 bg-white shadow-md rounded-lg border hover:shadow-lg transition"
    >
      <h2 className="text-xl font-bold text-gray-800">{company.name}</h2>
      <p className="text-gray-600">{company.industry}</p>
      <p className="text-gray-600">{company.location}</p>
      <p className="text-gray-600">{company.employees} Employees</p>
      <a
        href={company.website}
        target="_blank"
        rel="noreferrer"
        className="text-blue-600 hover:underline"
      >
        Visit Website
      </a>
    </motion.div>
  );
}
