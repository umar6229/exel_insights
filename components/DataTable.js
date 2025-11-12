"use client";

export default function DataTable({ data }) {
  if (!data || data.length === 0) return null;

  const keys = Object.keys(data[0]);

  return (
    <div className="overflow-x-auto border rounded-lg mt-4">
      <table className="table-auto w-full border-collapse">
        <thead className="bg-gray-200">
          <tr>
            {keys.map((key) => (
              <th key={key} className="px-3 py-2 border">{key}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.slice(0, 10).map((row, i) => (
            <tr key={i} className="odd:bg-white even:bg-gray-50">
              {keys.map((key) => (
                <td key={key} className="px-3 py-2 border">{row[key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-gray-500 mt-2">Showing first 10 rows</p>
    </div>
  );
}
