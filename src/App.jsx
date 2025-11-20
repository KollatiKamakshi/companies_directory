import React from 'react';
import CompaniesProvider   from './context/CompaniesProvider';
import Directory from './pages/Directory';
import Header from './components/Header';

export default function App() {
  return (
    <CompaniesProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-6xl mx-auto p-4">
          <Directory />
        </main>
      </div>
    </CompaniesProvider>
  );
}
