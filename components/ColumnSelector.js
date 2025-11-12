"use client";
import { useState, useEffect } from "react";

export default function ColumnSelector({ data, onSelect }) {
    
    // const keys = Object.keys(data[0]);
    const [xKey, setXKey] = useState("");
    const [yKey, setYKey] = useState("");
    const keys = data && data.length > 0 ? Object.keys(data[0]) : [];
    useEffect(() => {
        setXKey(keys[0]);
        setYKey(keys[1]);
    },[]);

    useEffect(() => {
        onSelect({ xKey, yKey });
    }, [xKey, yKey]);
    
    if (!data || data.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-4 mt-4 p-4 border rounded-lg shadow-sm bg-gray-50">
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
    </div>
  );
}
