import React from 'react';
import { DollarSign, Activity, PieChart, TrendingUp } from 'lucide-react';

const MetricCard = ({ label, value, icon: Icon, color = "blue" }) => (
    <div className="bg-slate-800/40 backdrop-blur-sm p-4 rounded-xl border border-white/5 hover:border-white/10 shadow-lg hover:shadow-xl transition-all group">
        <div className="flex items-start justify-between">
            <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{label}</p>
                <p className="mt-2 text-lg font-bold text-white group-hover:text-blue-200 transition-colors">{value}</p>
            </div>
            <div className={`p-2.5 rounded-lg bg-${color}-500/10 text-${color}-400 group-hover:bg-${color}-500/20 transition-colors`}>
                <Icon className="h-5 w-5" />
            </div>
        </div>
    </div>
);

const CompanyHeader = ({ data }) => {
    if (!data) return null;

    const { companyName, currentPrice, highLow, marketCap, stockPe, bookValue, dividendYield, roce, roe } = data;

    return (
        <div className="w-full mb-8 animate-fade-in">
            <div className="glass-dark rounded-3xl p-8 mb-6 border border-slate-700/50">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                    <div>
                        <h1 className="text-4xl font-extrabold text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
                            {companyName}
                        </h1>
                        <p className="text-slate-400 mt-2 font-medium text-lg">BSE: <span className="text-white font-mono">{data.scripCode}</span></p>
                    </div>
                    <div className="mt-6 md:mt-0 text-right bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                        <p className="text-sm text-slate-400 font-medium uppercase tracking-wider mb-1">Current Price</p>
                        <p className="text-5xl font-bold text-white tracking-tighter">₹ {currentPrice}</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    <MetricCard label="Market Cap" value={`₹ ${marketCap} Cr`} icon={DollarSign} color="indigo" />
                    <MetricCard label="High / Low" value={`₹ ${highLow}`} icon={Activity} color="emerald" />
                    <MetricCard label="Stock P/E" value={stockPe} icon={PieChart} color="purple" />
                    <MetricCard label="Book Value" value={`₹ ${bookValue}`} icon={TrendingUp} color="blue" />
                    <MetricCard label="ROCE" value={`${roce}%`} icon={TrendingUp} color="green" />
                    <MetricCard label="ROE" value={`${roe}%`} icon={TrendingUp} color="teal" />
                </div>
            </div>
        </div>
    );
};

export default CompanyHeader;
