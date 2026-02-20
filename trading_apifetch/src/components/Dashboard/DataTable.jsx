import React, { useState, useEffect } from "react";
import {
  ArrowUpDown,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const DataTable = ({ columns, data, hasSearched }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Reset page when data changes
  useEffect(() => {
    setCurrentPage(1);
  }, [data]);

  if (!hasSearched) {
    return (
      <div className="flex flex-col items-center justify-center p-20 glass-dark rounded-3xl text-center animate-fade-in-up border border-slate-700/50">
        <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-xl ring-4 ring-slate-800/50">
          <span className="text-5xl">🔍</span>
        </div>
        <h3 className="text-2xl font-bold text-white">Start Your Search</h3>
        <p className="text-slate-400 mt-2 max-w-md text-lg">
          Enter a company name or ticker symbol above to generate a report.
        </p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-16 glass-dark rounded-3xl text-center animate-pulse-once border border-slate-700/50">
        <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4">
          <span className="text-3xl text-slate-500">∅</span>
        </div>
        <h3 className="text-xl font-medium text-white">No results found</h3>
        <p className="text-slate-400 mt-1">Try adjusting your search terms.</p>
      </div>
    );
  }

  // Pagination Logic
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = data.slice(startIndex, startIndex + itemsPerPage);

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-700/50 bg-slate-900/30 flex flex-col h-full animate-fade-in w-full">
      <div className="overflow-x-auto custom-scrollbar">
        <table className="min-w-full divide-y divide-slate-700/50">
          <thead className="bg-slate-800/80 backdrop-blur-sm">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap group hover:bg-slate-700/50 cursor-pointer transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <span>{col.label}</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50 bg-transparent">
            {currentData.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="hover:bg-blue-500/10 transition-colors duration-150 group odd:bg-white/5 even:bg-transparent"
              >
                {columns.map((col, colIndex) => (
                  <td
                    key={`${rowIndex}-${col.key}`}
                    className={`px-6 py-4 whitespace-nowrap text-sm ${colIndex === 0
                        ? "font-semibold text-white sticky left-0 bg-slate-900/90 z-10 shadow-xl" // Sticky first column
                        : "text-slate-300 font-medium"
                      }`}
                  >
                    {col.key === "change" ? (
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${row[col.key].includes("+")
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                          }`}
                      >
                        {row[col.key]}
                      </span>
                    ) : (
                      <span className="truncate max-w-[200px] block" title={row[col.key]}>{row[col.key]}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 0 && (
        <div className="bg-slate-800/50 px-6 py-4 border-t border-slate-700/50 flex items-center justify-between backdrop-blur-sm">
          <span className="text-sm text-slate-400 font-medium">
            Showing <span className="text-white">{startIndex + 1}</span> to{" "}
            <span className="text-white">
              {Math.min(startIndex + itemsPerPage, data.length)}
            </span>{" "}
            of <span className="text-white">{data.length}</span> results
          </span>
          <div className="flex space-x-2">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-700 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-700 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
