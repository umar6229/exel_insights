"use client";
import { useState, useEffect } from "react";
import FileUploader from "../components/FileUploader";
import DataTable from "../components/DataTable";
import Filters from "../components/Filters";
import Slicers from "../components/Slicers";
import CalculatedField from "../components/CalculatedField";
import ChartBuilder from "../components/ChartBuilder";
import ChartsGrid from "../components/ChartsGrid";
import Charts from "../components/Charts";
import DashboardTabs from "../components/DashboardTabs";
import GridTable from "../components/GridTable";
import FileMetadata from "../components/FileMetadata";
export default function Home() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [calculatedFields, setCalculatedFields] = useState([]);
  const [charts, setCharts] = useState([]);
  const [layout, setLayout] = useState([]);
  const [showTable, setShowTable] = useState(true);
  const [dashboards, setDashboards] = useState([{ name: "Main", charts: [] }]);
  const [activeDash, setActiveDash] = useState(0);
  const [fileMetadata, setFileMetadata] = useState({
    fileName: "",
    fileSize: 0,
    fileType: "",
    lastModified: "",
  });
  // ✅ Load from localStorage on mount

  useEffect(() => {
    const savedData = localStorage.getItem("excelData");
    const savedCharts = localStorage.getItem("charts");
    const savedLayout = localStorage.getItem("chartsLayout");
    if (savedData) setData(JSON.parse(savedData));
    if (savedCharts) setCharts(JSON.parse(savedCharts));
    if (savedLayout) setLayout(JSON.parse(savedLayout));
  }, []);

  // ✅ Save Excel data
  useEffect(() => {
    if (data.length > 0) {
      localStorage.setItem("excelData", JSON.stringify(data));
    }
  }, [data]);

  // ✅ Save Charts + Layout
  useEffect(() => {
    localStorage.setItem("charts", JSON.stringify(charts));
  }, [charts]);

  useEffect(() => {
    if (layout.length > 0) {
      localStorage.setItem("layout", JSON.stringify(layout));
    }
  }, [layout]);

  // ✅ Upload
  const handleUpload = (uploaded, file) => {
    setData(uploaded); // limit to first 1000 rows
    setFilteredData(uploaded);
    setCharts([]);
    setLayout([]);
    setCalculatedFields([]);

    // Update file metadata
    setFileMetadata({
      fileName: file.fileName,
      fileSize: file.fileSize,
      fileType: file.fileType,
      lastModified: file.lastModified,
    });

    localStorage.setItem("excelData", JSON.stringify(uploaded));
    localStorage.removeItem("charts");
    localStorage.removeItem("chartsLayout");
  };
  const handleAddCalculated = ({ name, formula }) => {
    setCalculatedFields((prev) => [...prev, { name, formula }]);
  };

  const handleAddChart = (chart) => {
    setCharts((prev) => [...prev, chart]);
    const updated = [...dashboards];
    updated[activeDash].charts.push(chart);
    setDashboards(updated);
  };
  const handleRemoveChart = (idx) => {
    const updated = [...dashboards];
    updated[activeDash].charts.splice(idx, 1);
    setDashboards(updated);
    setCharts((prev) => prev.filter((_, i) => i !== idx));
  };

  // ✅ Layout changes
  const handleLayoutChange = (newLayout) => {
    setLayout(newLayout);
  };
  const handleCrossFilter = (point) => {
    // Filter processedData based on clicked chart element
    const newFiltered = processedData.filter(
      (row) => row[point.dataKey] === point.value
    );
    setFilteredData(newFiltered);
  };
  function applyCalculatedFields(data, fields) {
    return data.map((row) => {
      let newRow = { ...row };
      fields.forEach(({ name, formula }) => {
        try {
          // Replace column names with row values
          let expr = formula;
          Object.keys(row).forEach((col) => {
            expr = expr.replaceAll(col, row[col]);
          });
          newRow[name] = eval(expr); // simple JS eval for MVP
        } catch {
          newRow[name] = null;
        }
      });
      return newRow;
    });
  }
  const processedData = applyCalculatedFields(filteredData, calculatedFields);

  // ✅ Reset
  const handleReset = () => {
    setData([]);
    setFilteredData([]);
    setCalculatedFields([]);
    setDashboards([{ name: "Main", charts: [] }]);
    setCharts([]);
    setLayout([]);
    localStorage.clear();
  };
  // Small helper for conditional classes
  const cx = (...parts) => parts.filter(Boolean).join(" ");
  const dark = true;
  return (
    <main
      className={cx(
        "min-h-screen p-8 flex flex-col gap-6 transition-colors duration-300 ease-in-out",
        dark
          ? "bg-gray-950 text-gray-100"
          : "bg-gradient-to-b from-white to-gray-50 text-gray-800"
      )}
    >
      <FileUploader onData={handleUpload} />
      {data.length > 0 && <Slicers data={data} onFilter={setFilteredData} />}
      {data.length > 0 && (
        <CalculatedField data={data} onAdd={handleAddCalculated} />
      )}
      {/* <DashboardTabs
        dashboards={dashboards}
        onSelect={(idx) => setActiveDash(idx)}
      /> */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className={cx(
            "lg:col-span-2 rounded-2xl p-5 border shadow-lg transition-all duration-300",
            dark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-100"
          )}
        >
          {showTable && (
            <GridTable
              data={processedData}
              onSelectionChanged={(selectedRows) => {
                console.log("Selected rows:", selectedRows);
              }}
            />
          )}
          <ChartBuilder
            data={processedData}
            onAdd={handleAddChart}
            showTable={showTable}
            setShowTable={setShowTable}
          />
          <ChartsGrid
            charts={dashboards[activeDash].charts}
            data={processedData}
            onRemove={handleRemoveChart}
            onLayoutChange={handleLayoutChange}
          />
        </div>
      </section>
    </main>
  );
}
