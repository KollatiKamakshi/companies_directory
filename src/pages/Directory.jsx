// src/pages/Directory.jsx
import React, { useMemo, useState } from 'react';
import useCompanies from '../context/useCompanies';
import Filters from '../components/Filters';
import CompanyCard from '../components/CompanyCard';
import CompanyTable from '../components/CompanyTable';
import Pagination from '../components/Pagination';

export default function Directory() {
  const { filtered, loading, error } = useCompanies();
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  

  React.useEffect(() => setCurrentPage(1), [filtered, pageSize]);

  const paged = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, currentPage, pageSize]);

  if (loading) return <div className="text-center p-10 text-gray-500">Loading companies…</div>;
  if (error) return <div className="text-center p-10 text-red-600">Error: {error}</div>;

  return (
    <section>
      <Filters pageSize={pageSize} setPageSize={setPageSize} />

      <div className="grid gap-4">
  
        <div className="block md:hidden grid gap-4">
          {paged.map(c => <CompanyCard key={c.id} company={c} />)}
        </div>

        
        <div className="hidden md:block">
          <CompanyTable companies={paged} />
        </div>
      </div>

      <Pagination
        total={filtered.length}
        pageSize={pageSize}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </section>
  );
}
