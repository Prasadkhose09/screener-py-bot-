import React from "react";
import { Download } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const DownloadBtn = ({ data, fileName = "data", title = "Market Report" }) => {
  const handleDownloadCSV = () => {
    if (!data || data.length === 0) return;
    const headers = Object.keys(data[0]);

    // Escape values containing commas or quotes
    const escapeCsvValue = (str) => {
      if (typeof str !== "string") return str;
      if (str.includes(",") || str.includes('"') || str.includes("\n")) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const csvContent = [
      headers.join(","),
      ...data.map((row) =>
        headers.map((header) => escapeCsvValue(row[header])).join(","),
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${fileName}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadPDF = () => {
    if (!data || data.length === 0) return;
    const doc = new jsPDF();

    // Add Title
    doc.setFontSize(16);
    doc.text(title, 14, 20);

    // Add Timestamp
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 27);

    const headers = Object.keys(data[0]);
    const tableData = data.map((row) => Object.values(row));

    autoTable(doc, {
      startY: 35,
      head: [headers],
      body: tableData,
      theme: "grid",
      headStyles: { fillColor: [30, 41, 59] }, // Slate-800
      styles: { fontSize: 8 },
    });
    doc.save(`${fileName}.pdf`);
  };

  return (
    <div className="flex gap-3">
      <button
        onClick={handleDownloadCSV}
        className="flex items-center px-5 py-2.5 bg-emerald-600/90 hover:bg-emerald-500 text-white rounded-xl shadow-lg shadow-emerald-900/20 hover:shadow-emerald-500/30 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 font-semibold text-sm backdrop-blur-sm border border-emerald-500/50"
      >
        <Download className="w-4 h-4 mr-2" />
        CSV
      </button>
      <button
        onClick={handleDownloadPDF}
        className="flex items-center px-5 py-2.5 bg-rose-600/90 hover:bg-rose-500 text-white rounded-xl shadow-lg shadow-rose-900/20 hover:shadow-rose-500/30 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 font-semibold text-sm backdrop-blur-sm border border-rose-500/50"
      >
        <Download className="w-4 h-4 mr-2" />
        PDF
      </button>
    </div>
  );
};

export default DownloadBtn;
