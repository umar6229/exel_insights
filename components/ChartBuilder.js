"use client";
import { useState } from "react";

export default function ChartBuilder({ data, onAdd, showTable, setShowTable }) {
  const keys = data[0] ? Object.keys(data[0]) : [];
  const [chartType, setChartType] = useState("bar");
  const [xKey, setXKey] = useState(keys[0]);
  const [yKey, setYKey] = useState(keys[1]);

  const handleAdd = () => {
    onAdd({ chartType, xKey, yKey });
  };
  const handleShowTable = () => {
    setShowTable((prev) => !prev);
  };
  if (!data || data.length === 0) return null;
const cx = (...parts) => parts.filter(Boolean).join(" ");
  const dark = true;
  return (
    <>
      {/* <div className="flex flex-wrap gap-4 mt-4 p-4 border rounded-lg shadow-sm bg-gray-50">
      <div>
        <label className="block text-sm font-semibold">Chart Type</label>
        <select
          className="border px-2 py-1 rounded"
          value={chartType}
          onChange={(e) => setChartType(e.target.value)}
        >
          <option value={"bar"}>Bar</option>
          <option value={"line"}>Line</option>
          <option value={"area"}>Area</option>
          <option value={"pie"}>Pie</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-semibold">X-Axis</label>
        <select
          className="border px-2 py-1 rounded"
          value={xKey}
          onChange={(e) => setXKey(e.target.value)}
        >
          {keys.map((key) => (
            <option key={key} value={key}>{key}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-semibold">Y-Axis</label>
        <select
          className="border px-2 py-1 rounded"
          value={yKey}
          onChange={(e) => setYKey(e.target.value)}
        >
          {keys.map((key) => (
            <option key={key} value={key}>{key}</option>
          ))}
        </select>
      </div>
      <button
        className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        onClick={handleAdd}
      >
        ➕ Add Chart
      </button>

      <button
        className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        onClick={handleShowTable}
      >
        Table {showTable ? "Hide" : "Show"}
      </button>

    </div> */}

      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Charts</h3>
        <div className="flex items-center gap-2">
          <select
            className={cx(
              "p-2 rounded-lg border shadow-sm transition",
              dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
            )}
            value={chartType}
            onChange={(e) => setChartType(e.target.value)}
          >
            <option value={"bar"}>Bar</option>
            <option value={"line"}>Line</option>
            <option value={"pie"}>Pie</option>
            <option value={"area"}>Area</option>
          </select>
          <select
            className={cx(
              "p-2 rounded-lg border shadow-sm transition",
              dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
            )}
            value={xKey}
            onChange={(e) => setXKey(e.target.value)}
          >
            <option>X-Axis</option>
            {keys.map((key) => (
              <option key={key} value={key}>
                {key}
              </option>
            ))}
          </select>
          <select
            className={cx(
              "p-2 rounded-lg border shadow-sm transition",
              dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
            )}
            value={yKey}
            onChange={(e) => setYKey(e.target.value)}
          >
            <option>Y-Axis</option>
            {keys.map((key) => (
              <option key={key} value={key}>
                {key}
              </option>
            ))}
          </select>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow"
            onClick={handleAdd}
          >
            Add Chart
          </button>
        </div>
      </div>
    </>
  );
}
