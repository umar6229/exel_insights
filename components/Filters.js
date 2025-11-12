"use client";
import { useState, useEffect } from "react";

export default function Filters({ data, onFilter }) {
  const [filters, setFilters] = useState({});

  const handleFilterChange = (col, value) => {
    setFilters((prev) => ({ ...prev, [col]: value }));
  };

  useEffect(() => {
    let filteredData = [...data];
    Object.entries(filters).forEach(([col, val]) => {
      if (val && val !== "All") {
        filteredData = filteredData.filter((row) => row[col] === val);
      }
    });
    onFilter(filteredData);
  }, [filters]);

  if (!data || data.length === 0) return null;
  const keys = Object.keys(data[0]);
  return (
    <div className="flex flex-wrap gap-4 mt-4 p-4 border rounded-lg shadow-sm bg-gray-50">
      {keys?.map((col) => {
        const uniqueValues = [...new Set(data.map((row) => row[col]))];
        if (uniqueValues.length > 20) return null; // skip numeric columns
        return (
          <div key={col}>
            <label className="block text-sm font-semibold">{col}</label>
            <select
              className="border px-2 py-1 rounded"
              onChange={(e) => handleFilterChange(col, e.target.value)}
            >
              <option>All</option>
              {uniqueValues.map((val, idx) => (
                <option key={idx} value={val}>
                  {val}
                </option>
              ))}
            </select>
          </div>
        );
      })}
    </div>
  );
}
