"use client";
import { useState } from "react";
import * as XLSX from "xlsx";

export default function FileUploader({ onData }) {
  const [fileName, setFileName] = useState("");
  const [fileInfo, setFileInfo] = useState({
      fileName: "",
      fileSize: 0,
      fileType: "",
      lastModified: "",
      rows:0,
      cols:0,
    })

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    const data = await file.arrayBuffer();
    // Enable cellDates to parse dates as JS Date objects
    const workbook = XLSX.read(data, { cellDates: true });
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    // Parse dates, not raw numbers
    let jsonData = XLSX.utils.sheet_to_json(worksheet);

    // Post-process: convert any Date objects to ISO strings
    jsonData = jsonData.map(row => {
      const newRow = { ...row };
      Object.keys(newRow).forEach(key => {
        if (newRow[key] instanceof Date) {
          // Format date as DD-MM-YYYY
          const d = newRow[key];
          const day = String(d.getDate()).padStart(2, '0');
          const month = String(d.getMonth() + 1).padStart(2, '0');
          const year = d.getFullYear();
          newRow[key] = `${day}-${month}-${year}`;
        }
      });
      return newRow;
    });
    const filInfo = {
      fileName: file.name,
      fileSize: (file.size / 1024 / 1024).toFixed(2),
      fileType: file.name.split('.').pop(),
      lastModified: file.lastModified.toLocaleString(),
      rows:jsonData.length,
      cols:Object.keys(jsonData[0]).length,
    };
    setFileInfo(filInfo)
    onData(jsonData,filInfo);
  };
  const cx = (...parts) => parts.filter(Boolean).join(" ");
  const dark = true;
  return (
    // <div className="p-4 border rounded-xl shadow-sm">
    //   <input type="file" accept=".xlsx, .xls" onChange={handleFile} />
    //   {fileName && <p className="text-sm mt-2">Uploaded: {fileName}</p>}
    // </div>


<section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Upload card (compact with file info) */}
        <div
          className={cx(
            "md:col-span-2 rounded-2xl p-5 border transition-all duration-300 shadow-lg",
            dark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-100"
          )}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm opacity-70">Choose File</p>
              <p className="text-xs opacity-50">Upload a .xlsx or .csv file to begin analysis</p>
            </div>
            <div className="text-sm opacity-80">
              Uploaded: <span className="font-medium">{fileInfo.fileName}</span>
            </div>
          </div>

          <div className="flex gap-4 items-center">
            <label className="flex-1">
              <input type="file" className="hidden" accept=".xlsx, .xls" onChange={handleFile} />
              <div
                className={cx(
                  "p-3 rounded-lg border cursor-pointer transition shadow-sm hover:shadow-md",
                  dark ? "bg-gray-800 border-gray-700 hover:bg-gray-700" : "bg-white border-dashed border-gray-200 hover:bg-gray-50"
                )}
              >
                <div className="text-sm opacity-70">Click or drag file here</div>
              </div>
            </label>

            {/* Compact file metadata */}
            <div className="grid grid-cols-3 gap-3 w-1/3">
              <div className={cx("p-3 rounded-lg border shadow-sm transition", dark ? "bg-gray-800 border-gray-700" : "bg-white/80 border-gray-100")}>
                <p className="text-xs opacity-50">Rows</p>
                <p className="font-semibold">{fileInfo.rows}</p>
              </div>
              <div className={cx("p-3 rounded-lg border shadow-sm transition", dark ? "bg-gray-800 border-gray-700" : "bg-white/80 border-gray-100")}>
                <p className="text-xs opacity-50">Cols</p>
                <p className="font-semibold">{fileInfo.cols}</p>
              </div>
              <div className={cx("p-3 rounded-lg border shadow-sm transition", dark ? "bg-gray-800 border-gray-700" : "bg-white/80 border-gray-100")}>
                <p className="text-xs opacity-50">Size</p>
                <p className="font-semibold">{fileInfo.fileSize}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <aside className={cx("rounded-2xl shadow-lg p-5 border transition-all duration-300", dark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-100")}>
          <p className="text-sm opacity-60">File</p>
          <p className="font-semibold mb-2">{fileInfo.fileName}</p>

          <div className="flex gap-3 mt-2">
            <div className={cx("flex-1 text-center p-3 rounded-lg border shadow-sm transition", dark ? "bg-gray-800 border-gray-700" : "bg-gradient-to-br from-white to-gray-50 border-gray-100")}>
              <p className="text-xs opacity-50">Last modified</p>
              <p className="font-medium">{fileInfo.lastModified}</p>
            </div>
            <div className={cx("flex-1 text-center p-3 rounded-lg border shadow-sm transition", dark ? "bg-gray-800 border-gray-700" : "bg-gradient-to-br from-white to-gray-50 border-gray-100")}>
              <p className="text-xs opacity-50">Type</p>
              <p className="font-medium">{fileInfo.fileType}</p>
            </div>
          </div>
        </aside>
      </section>

  );
}
