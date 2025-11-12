"use client";
import { useState, useEffect } from "react";

export default function Slicers({ data, onFilter }) {
  const isNumericColumn = (col) => {
    return data.every((row) => {
      const value = row[col];
      // Check if the value is a number or a string that represents a number
      return (
        value === null ||
        value === "" ||
        (!isNaN(value) && !isNaN(parseFloat(value)))
      );
    });
  };

  const columns = Object.keys(data[0]);
  const [filters, setFilters] = useState({});
  const [customFilters, setCustomFilters] = useState([]);
  const [showAddFilter, setShowAddFilter] = useState(false);
  const [newFilter, setNewFilter] = useState({
    column: "",
    operator: "equals",
    value: "",
  });

  const operators = [
    { value: "equals", label: "Equals" },
    { value: "contains", label: "Contains" },
    { value: "greaterThan", label: "Greater Than" },
    { value: "greaterThanEqual", label: "Greater Than or Equal" },
    { value: "lessThan", label: "Less Than" },
    { value: "lessThanEqual", label: "Less Than or Equal" },
    { value: "startsWith", label: "Starts With" },
    { value: "endsWith", label: "Ends With" },
  ];

  const handleChange = (col, val) => {
    setFilters((prev) => ({ ...prev, [col]: val }));
  };

  const handleAddFilter = () => {
    if (!newFilter.column || !newFilter.value) return;
    setCustomFilters((prev) => [...prev, newFilter]);
    setNewFilter({ column: "", operator: "equals", value: "" });
    setShowAddFilter(false);
  };

  const handleRemoveFilter = (index) => {
    setCustomFilters((prev) => prev.filter((_, i) => i !== index));
  };

  const applyFilter = (row, filter) => {
    const value = row[filter.column];
    const filterValue = filter.value;

    switch (filter.operator) {
      case "equals":
        return value === filterValue;
      case "contains":
        return String(value)
          .toLowerCase()
          .includes(String(filterValue).toLowerCase());
      case "greaterThan":
        return Number(value) > Number(filterValue);
      case "greaterThanEqual":
        return Number(value) >= Number(filterValue);
      case "lessThan":
        return Number(value) < Number(filterValue);
      case "lessThanEqual":
        return Number(value) <= Number(filterValue);
      case "startsWith":
        return String(value)
          .toLowerCase()
          .startsWith(String(filterValue).toLowerCase());
      case "endsWith":
        return String(value)
          .toLowerCase()
          .endsWith(String(filterValue).toLowerCase());
      default:
        return true;
    }
  };

  useEffect(() => {
    let filtered = [...data];

    // Apply regular filters
    Object.entries(filters).forEach(([col, val]) => {
      if (val && val !== "All") {
        filtered = filtered.filter((row) => row[col] === val);
      }
    });

    // Apply custom filters
    customFilters.forEach((filter) => {
      filtered = filtered.filter((row) => applyFilter(row, filter));
    });

    onFilter(filtered);
  }, [filters, customFilters, data, onFilter]);

  const handleReset = () => {
    setFilters({});
    setCustomFilters([]);
    setNewFilter({ column: "", operator: "equals", value: "" });
  };
  const cx = (...parts) => parts.filter(Boolean).join(" ");
  const dark = true;
  if (!data || data.length === 0) return null;
  return (
    // <div className="mb-4 space-y-4">
    //   <div className="flex justify-between items-center">
    //     <h3 className="text-lg font-semibold">Filters</h3>
    //     <div className="space-x-2">
    //       <button
    //         onClick={() => setShowAddFilter(true)}
    //         className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded text-sm"
    //       >
    //         Add Custom Filter
    //       </button>
    //       <button
    //         onClick={handleReset}
    //         className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded text-sm"
    //       >
    //         Reset All Filters
    //       </button>
    //     </div>
    //   </div>

    //   {/* Custom Filter Form */}
    //   {showAddFilter && (
    //     <div className="p-4 bg-gray-50 rounded-lg shadow">
    //       <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
    //         <div>
    //           <label className="block text-sm font-semibold mb-1">Column</label>
    //           <select
    //             className="w-full border px-2 py-1 rounded"
    //             value={newFilter.column}
    //             onChange={(e) => setNewFilter(prev => ({ ...prev, column: e.target.value }))}
    //           >
    //             <option value="">Select Column</option>
    //             {columns.map((col) => (
    //               <option key={col} value={col}>{col}</option>
    //             ))}
    //           </select>
    //         </div>
    //         <div>
    //           <label className="block text-sm font-semibold mb-1">Operator</label>
    //           <select
    //             className="w-full border px-2 py-1 rounded"
    //             value={newFilter.operator}
    //             onChange={(e) => setNewFilter(prev => ({ ...prev, operator: e.target.value }))}
    //           >
    //             {operators.map(op => (
    //               <option key={op.value} value={op.value}>{op.label}</option>
    //             ))}
    //           </select>
    //         </div>
    //         <div>
    //           <label className="block text-sm font-semibold mb-1">Value</label>
    //           <input
    //             type="text"
    //             className="w-full border px-2 py-1 rounded"
    //             value={newFilter.value}
    //             onChange={(e) => setNewFilter(prev => ({ ...prev, value: e.target.value }))}
    //             placeholder="Enter value..."
    //           />
    //         </div>
    //         <div className="flex items-end space-x-2">
    //           <button
    //             onClick={handleAddFilter}
    //             className="px-4 py-1 bg-green-500 hover:bg-green-600 text-white rounded"
    //           >
    //             Add
    //           </button>
    //           <button
    //             onClick={() => setShowAddFilter(false)}
    //             className="px-4 py-1 bg-gray-300 hover:bg-gray-400 text-gray-700 rounded"
    //           >
    //             Cancel
    //           </button>
    //         </div>
    //       </div>
    //     </div>
    //   )}

    //   {/* Active Custom Filters */}
    //   {customFilters.length > 0 && (
    //     <div className="flex flex-wrap gap-2">
    //       {customFilters.map((filter, index) => (
    //         <div key={index} className="flex items-center bg-blue-100 px-3 py-1 rounded">
    //           <span className="text-sm">
    //             {filter.column} {operators.find(op => op.value === filter.operator)?.label} {filter.value}
    //           </span>
    //           <button
    //             onClick={() => handleRemoveFilter(index)}
    //             className="ml-2 text-red-500 hover:text-red-600"
    //           >
    //             ×
    //           </button>
    //         </div>
    //       ))}
    //     </div>
    //   )}

    //   {/* Regular Filters */}
    //   <div className="flex flex-wrap gap-4 p-4 bg-gray-50 rounded-lg shadow">
    //     {columns.map((col) => {
    //       // Skip numeric columns for dropdown filters
    //       if (isNumericColumn(col)) return null;

    //       const uniqueValues = [...new Set(data.map((row) => row[col]))];
    //       return (
    //         <div key={col}>
    //           <label className="block text-sm font-semibold">{col}</label>
    //           <select
    //             className="border px-2 py-1 rounded"
    //             onChange={(e) => handleChange(col, e.target.value)}
    //             value={filters[col] || "All"}
    //           >
    //             <option>All</option>
    //             {uniqueValues.map((val, idx) => (
    //               <option key={idx} value={val}>
    //                 {val}
    //               </option>
    //             ))}
    //           </select>
    //         </div>
    //       );
    //     })}
    //   </div>
    // </div>

    <section
      className={cx(
        "rounded-2xl shadow-lg p-6 border transition-all duration-300",
        dark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-100"
      )}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Filters</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddFilter(true)}
            className="px-3 py-1 rounded-lg bg-blue-600 text-white shadow"
          >
            Add Custom Filter
          </button>
          <button
            onClick={handleReset}
            className={cx(
              "px-3 py-1 rounded-lg border",
              dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
            )}
          >
            Reset
          </button>
        </div>
      </div>

      {/* compact filter controls */}
      {showAddFilter && (
        <div className="flex gap-3 flex-wrap mb-4">
          <select
            className={cx(
              "p-2 rounded-lg border shadow-sm transition w-48",
              dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
            )}
          >
            {columns.map((col) => (
              <option key={col} value={col}>
                {col}
              </option>
            ))}
          </select>
          <select
            className={cx(
              "p-2 rounded-lg border shadow-sm transition w-40",
              dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
            )}
          >
            {operators.map((op) => (
              <option key={op.value} value={op.value}>
                {op.label}
              </option>
            ))}
          </select>
          <input
            value={newFilter.value}
            onChange={(e) =>
              setNewFilter((prev) => ({ ...prev, value: e.target.value }))
            }
            placeholder="Enter value..."
            className={cx(
              "p-2 rounded-lg border w-60",
              dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
            )}
          />

          <button
            onClick={handleAddFilter}
            className="px-4 py-2 bg-green-500 text-white rounded-lg shadow"
          >
            Add
          </button>
          <button
            onClick={() => setShowAddFilter(false)}
            className={cx(
              "px-4 py-2 rounded-lg border",
              dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
            )}
          >
            Cancel
          </button>
        </div>
      )}

      {/* preset chips */}
      {customFilters.length > 0 && (
        <div className="flex gap-2 flex-wrap mb-4">
          {customFilters.map((filter, index) => (
            <>
              <span
                key={index}
                className="text-sm px-3 py-1 bg-blue-50 text-blue-700 rounded-full border border-blue-100"
              >
                {filter.column}{" "}
                {operators.find((op) => op.value === filter.operator)?.label}{" "}
                {filter.value}
              </span>
              <button
                onClick={() => handleRemoveFilter(index)}
                className="ml-2 text-red-500 hover:text-red-600"
              >
                ×
              </button>
            </>
          ))}
        </div>
      )}

      {/* dropdown matrix */}
      <div className="flex flex-wrap gap-4 p-4 bg-gray-50 rounded-lg shadow">
        {columns.map((col) => {
          // Skip numeric columns for dropdown filters
          if (isNumericColumn(col)) return null;
          const uniqueValues = [...new Set(data.map((row) => row[col]))];
          return (
            <select
              key={col}
              className={cx(
                "p-2 rounded-lg border shadow-sm transition",
                dark
                  ? "bg-gray-800 border-gray-700"
                  : "bg-white border-gray-200"
              )}
            >
              <option>{col}</option>
              <option>All</option>
              {uniqueValues.map((val, idx) => (
                <option key={idx} value={val}>
                  {val}
                </option>
              ))}
            </select>
          );
        })}
      </div>

      {/* field builder */}
      {/* <div className="mt-4 flex gap-3 items-center">
          <input placeholder="Field name" className={cx("p-2 rounded-lg border w-48", dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200")} />
          <input placeholder="Formula (e.g. Sales - Cost)" className={cx("p-2 rounded-lg border flex-1", dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200")} />
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow">Add Field</button>
        </div> */}
    </section>
  );
}
