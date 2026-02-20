import React, { useState } from "react";
import { Search, Loader2 } from "lucide-react";
import DataTable from "../components/Dashboard/DataTable";
import CompanyHeader from "../components/Dashboard/CompanyHeader";
import DownloadBtn from "../components/Dashboard/DownloadBtn";
import { fetchCompanyDetails } from "../services/screenerApi";

const Screener = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [companyData, setCompanyData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError(null);
    setCompanyData(null);

    try {
      const data = await fetchCompanyDetails(searchTerm.trim());
      setCompanyData(data);
    } catch (err) {
      setError("Failed to fetch company data. Please check the name/code and try again.");
    } finally {
      setLoading(false);
    }
  };

  const getColumns = (dataList) => {
    if (!dataList || dataList.length === 0) return [];
    const keys = Object.keys(dataList[0]);
    return keys.map((key) => ({ key, label: key }));
  };

  return (
    <div className="space-y-10 pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 animate-fade-in">
        <div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">
            Stock<span className="text-blue-500">Screener</span>
          </h1>
          <p className="text-slate-400 mt-2 text-lg">
            Deep dive into financial data with real-time analytics.
          </p>
        </div>
      </div>

      {/* Search Input - Glassmorphism */}
      <div className="glass-dark p-8 rounded-3xl animate-fade-in-up">
        <form onSubmit={handleSearch} className="relative w-full max-w-2xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-6 w-6 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Enter Company Name (e.g., Reliance) or Scrip Code..."
            className="block w-full pl-12 pr-32 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all shadow-inner text-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading || !searchTerm.trim()}
            className="absolute right-2 top-2 bottom-2 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-blue-500/25"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Search"}
          </button>
        </form>
        {error && (
          <div className="mt-6 p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-center font-medium animate-pulse">
            {error}
          </div>
        )}
      </div>

      {/* Results Section */}
      {companyData && (
        <div className="space-y-12 animate-fade-in-up delay-100">
          <CompanyHeader data={companyData} />

          {[
            { title: "Quarterly Results", data: companyData.quarterlyResults },
            { title: "Profit & Loss", data: companyData.profitLoss },
            { title: "Balance Sheet", data: companyData.balanceSheet },
            { title: "Cash Flows", data: companyData.cashFlow },
            { title: "Ratios", data: companyData.ratios ? [companyData.ratios] : [] },
            { title: "Shareholding Pattern", data: companyData.shareholdingPattern },
          ].map((section, index) => (
            section.data && section.data.length > 0 && (
              <div key={index} className="glass-dark rounded-3xl overflow-hidden border border-slate-800">
                <div className="px-8 py-6 border-b border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-900/50">
                  <h3 className="text-2xl font-bold text-white tracking-wide">
                    {section.title}
                  </h3>
                  <DownloadBtn
                    data={section.data}
                    fileName={`${companyData.companyName}_${section.title.replace(/\s+/g, '_')}`}
                    title={`${companyData.companyName} - ${section.title}`}
                  />
                </div>
                <div className="p-2">
                  <DataTable
                    columns={getColumns(section.data)}
                    data={section.data}
                    hasSearched={true}
                  />
                </div>
              </div>
            )
          ))}
        </div>
      )}

      {/* Initial Empty State */}
      {!companyData && !loading && !error && (
        <div className="flex flex-col items-center justify-center p-24 glass-dark rounded-3xl text-center border-dashed border-2 border-slate-700">
          <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-black/20">
            <span className="text-4xl">🚀</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Ready to Explore?</h3>
          <p className="text-slate-400 max-w-md text-lg">
            Search for any Indian company to fetch real-time financial data, ratios, and downloadable reports.
          </p>
        </div>
      )}
    </div>
  );
};

export default Screener;
