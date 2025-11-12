"use client";
import { useState } from "react";

export default function CalculatedField({ data, onAdd }) {
  const [name, setName] = useState("");
  const [formula, setFormula] = useState("");

  const handleAdd = () => {
    if (!name || !formula) return;
    onAdd({ name, formula });
    setName("");
    setFormula("");
  };
  const cx = (...parts) => parts.filter(Boolean).join(" ");
  const dark = true;
  return (
     <section
      className={cx(
        "rounded-2xl shadow-lg p-6 border transition-all duration-300",
        dark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-100"
      )}
    >
    <div className="mt-4 flex gap-3 items-center">
      <input
       className={cx("p-2 rounded-lg border flex-1", dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200")}
        placeholder="Field Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
       className={cx("p-2 rounded-lg border flex-1", dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200")}
        placeholder="Formula (e.g. Sales - Cost)"
        value={formula}
        onChange={(e) => setFormula(e.target.value)}
      />
      <button
        onClick={handleAdd}
       className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow">
        Add Field
      </button>
    </div>
</section>
  );
}
