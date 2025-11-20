import { useState, useEffect, useMemo } from "react";
import { CompaniesContext } from "./CompaniesContext";

export default function CompaniesProvider({ children }) {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true); // initialize as true
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("All");
  const [location, setLocation] = useState("All");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    // fetch asynchronously, do not call setState synchronously outside promises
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

  
  const industries = useMemo(() => ["All", ...new Set(companies.map((c) => c.industry))], [companies]);
  const locations = useMemo(() => ["All", ...new Set(companies.map((c) => c.location))], [companies]);

 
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

    if (sortOrder === "asc") result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    else if (sortOrder === "desc") result = [...result].sort((a, b) => b.name.localeCompare(a.name));

    return result;
  }, [companies, search, industry, location, sortOrder]);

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
        sortOrder,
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
