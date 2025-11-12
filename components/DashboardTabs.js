"use client";
import { useState } from "react";

export default function DashboardTabs({ dashboards, onSelect }) {
  const [active, setActive] = useState(0);

  const handleClick = (index) => {
    setActive(index);
    onSelect(index);
  };

  return (
    <div className="flex space-x-4 mb-4">
      {dashboards.map((dash, idx) => (
        <button
          key={idx}
          className={`px-4 py-2 rounded-t-lg ${
            idx === active ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
          onClick={() => handleClick(idx)}
        >
          {dash.name || `Dashboard ${idx + 1}`}
        </button>
      ))}
    </div>
  );
}
