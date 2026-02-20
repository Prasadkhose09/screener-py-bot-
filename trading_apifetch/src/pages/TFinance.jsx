import React, { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import DataTable from "../components/Dashboard/DataTable";
import DownloadBtn from "../components/Dashboard/DownloadBtn";

const TFinance = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [tableData, setTableData] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const wrapperRef = useRef(null);

  // Mock Data for TFinance (Yahoo Finance)
  const allData = [
    {
      ticker: "SPY",
      name: "SPDR S&P 500 ETF",
      pe_ratio: "25.4",
      market_cap: "400B",
      yield: "1.3%",
      beta: "1.0",
    },
    {
      ticker: "QQQ",
      name: "Invesco QQQ Trust",
      pe_ratio: "30.1",
      market_cap: "180B",
      yield: "0.6%",
      beta: "1.1",
    },
    {
      ticker: "DIA",
      name: "SPDR Dow Jones",
      pe_ratio: "20.5",
      market_cap: "29B",
      yield: "1.8%",
      beta: "0.9",
    },
    {
      ticker: "IWM",
      name: "iShares Russell 2000",
      pe_ratio: "N/A",
      market_cap: "60B",
      yield: "1.1%",
      beta: "1.2",
    },
    {
      ticker: "VTI",
      name: "Vanguard Total Stock",
      pe_ratio: "24.2",
      market_cap: "280B",
      yield: "1.4%",
      beta: "1.0",
    },
    {
      ticker: "GLD",
      name: "SPDR Gold Shares",
      pe_ratio: "N/A",
      market_cap: "55B",
      yield: "0.0%",
      beta: "0.1",
    },
    {
      ticker: "TSLA",
      name: "Tesla Inc",
      pe_ratio: "50.4",
      market_cap: "700B",
      yield: "0.0%",
      beta: "2.0",
    },
    {
      ticker: "COIN",
      name: "Coinbase Global",
      pe_ratio: "N/A",
      market_cap: "40B",
      yield: "0.0%",
      beta: "3.1",
    },
    {
      ticker: "NVDA",
      name: "NVIDIA Corp",
      pe_ratio: "60.1",
      market_cap: "1.2T",
      yield: "0.1%",
      beta: "1.7",
    },
    {
      ticker: "AMD",
      name: "AMD",
      pe_ratio: "35.4",
      market_cap: "150B",
      yield: "0.0%",
      beta: "1.9",
    },
    {
      ticker: "INTC",
      name: "Intel Corp",
      pe_ratio: "15.2",
      market_cap: "130B",
      yield: "3.5%",
      beta: "0.8",
    },
    {
      ticker: "MSFT",
      name: "Microsoft",
      pe_ratio: "32.1",
      market_cap: "2.5T",
      yield: "0.9%",
      beta: "0.9",
    },
  ];

  const columns = [
    { key: "date", label: "Date" },
    { key: "ticker", label: "Ticker" },
    { key: "name", label: "Asset Name" },
    { key: "pe_ratio", label: "P/E Ratio" },
    { key: "market_cap", label: "Market Cap" },
    { key: "yield", label: "Yield" },
    { key: "beta", label: "Beta" },
  ];

  // Close suggestions on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [wrapperRef]);

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    setSelectedAsset(null); // Clear selected asset when typing

    if (term.length > 0) {
      const filtered = allData.filter(
        (item) =>
          item.name.toLowerCase().includes(term.toLowerCase()) ||
          item.ticker.toLowerCase().includes(term.toLowerCase()),
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSelectAsset = (asset) => {
    const historicalData = Array.from({ length: 15 }, (_, i) => {
      // Varying fields for simulation
      return {
        ...asset,
        pe_ratio:
          asset.pe_ratio !== "N/A"
            ? (parseFloat(asset.pe_ratio) + (Math.random() - 0.5)).toFixed(2)
            : "N/A",
        yield: `${(parseFloat(asset.yield) + (Math.random() * 0.2 - 0.1)).toFixed(2)}%`,
        date: new Date(Date.now() - i * 86400000).toISOString().split("T")[0], // Past dates
      };
    });

    setSelectedAsset(asset);
    setSearchTerm(`${asset.name} (${asset.ticker})`);
    setShowSuggestions(false);
    setTableData(historicalData);
  };

  const clearSearch = () => {
    setSearchTerm("");
    setSelectedAsset(null);
    setSuggestions([]);
    setShowSuggestions(false);
    setTableData([]);
  };

  // Data to pass to table

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Yahoo Finance Data
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Deep dive into financial metrics and asset performance.
          </p>
        </div>
        <div className="w-full md:w-auto">
          {tableData.length > 0 && (
            <DownloadBtn
              data={tableData}
              fileName={`tfinance_${selectedAsset?.ticker}`}
              title={`${selectedAsset?.name} (${selectedAsset?.ticker}) - Financial Metrics`}
            />
          )}
        </div>
      </div>

      <div className="bg-white p-1 rounded-2xl shadow-sm border border-slate-200 min-h-[500px] flex flex-col">
        {/* Search Area */}
        <div className="p-4 border-b border-slate-100 relative z-20">
          <div className="relative w-full max-w-lg mx-auto" ref={wrapperRef}>
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search assets (e.g. SPY, Tesla)..."
                className="pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 w-full transition-all shadow-sm"
                value={searchTerm}
                onChange={handleSearch}
                onFocus={() => {
                  if (searchTerm) setShowSuggestions(true);
                }}
                autoFocus
              />
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Suggestions Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-100 max-h-60 overflow-y-auto animate-fade-in-up">
                <ul className="py-2">
                  {suggestions.map((item, index) => (
                    <li
                      key={index}
                      onClick={() => handleSelectAsset(item)}
                      className="px-4 py-2 hover:bg-slate-50 cursor-pointer flex items-center justify-between group transition-colors"
                    >
                      <div className="flex flex-col">
                        <span className="font-medium text-slate-900">
                          {item.name}
                        </span>
                        <span className="text-xs text-slate-500">
                          {item.ticker}
                        </span>
                      </div>
                      <div className="text-sm font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded text-xs">
                        {item.ticker}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {showSuggestions && searchTerm && suggestions.length === 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-100 p-4 text-center text-slate-500 animate-fade-in-up">
                No matches found for "{searchTerm}"
              </div>
            )}
          </div>
          <div className="text-center mt-2 text-xs text-slate-400">
            15m delayed data
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 relative z-10">
          <DataTable
            columns={columns}
            data={tableData}
            hasSearched={!!selectedAsset}
          />
        </div>
      </div>
    </div>
  );
};

export default TFinance;
