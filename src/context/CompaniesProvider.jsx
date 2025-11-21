import { useState, useEffect, useMemo } from "react";
import { CompaniesContext } from "./CompaniesContext";

export default function CompaniesProvider({ children }) {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("All");
  const [location, setLocation] = useState("All");

  const [sortField, setSortField] = useState("name"); 
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const res = await fetch("/companies.json");
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setCompanies(data);
      } catch (err) {
        console.error("Error loading companies:", err);
        setError("Failed to load companies.");
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  const industries = useMemo(
    () => ["All", ...new Set(companies.map((c) => c.industry))],
    [companies]
  );

  const locations = useMemo(
    () => ["All", ...new Set(companies.map((c) => c.location))],
    [companies]
  );

  const filtered = useMemo(() => {
    let result = companies;

    if (search.trim() !== "") {
      result = result.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));
    }
    if (industry !== "All") {
      result = result.filter((c) => c.industry === industry);
    }
    if (location !== "All") {
      result = result.filter((c) => c.location === location);
    }

    result = [...result].sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];

      if (sortField === "employees") {
        aValue = Number(aValue);
        bValue = Number(bValue);
        return sortOrder === "asc" ? aValue - bValue : bValue - aValue;
      }

      return sortOrder === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    });

    return result;
  }, [companies, search, industry, location, sortField, sortOrder]);

  return (
    <CompaniesContext.Provider
      value={{
        companies,
        filtered,
        search,
        setSearch,
        industry,
        setIndustry,
        location,
        setLocation,

        sortField,
        sortOrder,
        setSortField,
        setSortOrder,

        industries,
        locations,
        loading,
        error,
      }}
    >
      {children}
    </CompaniesContext.Provider>
  );
}
