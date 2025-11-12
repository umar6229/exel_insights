"use client";
import GridLayout from "react-grid-layout";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

function renderPieLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name, value }) {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight="bold">
      {`${value}`}
    </text>
  );
}

export default function ChartsGrid({ charts, data, onRemove, onLayoutChange }) {
  if (!charts || charts.length === 0) return null;
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042","#873454"];

  // Default layout if not saved
  const layout = charts.map((_, i) => ({
    i: i.toString(),
    x: (i % 2) * 6,
    y: Math.floor(i / 2) * 8,
    w: 6,
    h: 8,
  }));
  const handleRemoveChart = (e, idx) => {
    e.stopPropagation();
    onRemove(idx);
  };
  const cx = (...parts) => parts.filter(Boolean).join(" ");
  const dark = true;
  return (
    // <div className={cx("h-64 rounded-lg border shadow-inner flex items-center justify-center text-gray-400 transition", dark ? "bg-gray-800 border-gray-700" : "bg-gradient-to-b from-white to-gray-50 border-gray-100")}> 
    <GridLayout
      className="layout mt-6"
      layout={layout}
      cols={12}
      rowHeight={30}
      width={1200}
      onLayoutChange={(newLayout) => onLayoutChange(newLayout)}
      draggableHandle=".drag-handle"
    >
      {charts.map((chart, idx) => (
        <div
          key={idx.toString()}
          className={cx("card rounded-xl p-1 shadow-lg relative",dark ? "bg-gray-800 border-gray-700" : "bg-gradient-to-b from-white to-gray-50 border-gray-100")}
        >
          <div className={"flex justify-between items-center p-2 border-b"}>
            <div className="drag-handle cursor-move w-full">
              <h2 className="font-semibold text-sm">
                {chart.chartType} ({chart.xKey} vs {chart.yKey})
              </h2>
            </div>
            <button
              className="text-xs bg-red-500 text-white px-2 py-1 rounded ml-2"
              onClick={(e) => handleRemoveChart(e, idx)}
            >
              ✖
            </button>
          </div>
          <div className={"h-full p-2"} >
            <ResponsiveContainer width="100%" height="90%">
              {chart.chartType === "bar" && (
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey={chart.xKey} angle={-45} textAnchor="end" height={60} type="category" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey={chart.yKey} fill="#3b82f6" />
                </BarChart>
              )}
              {chart.chartType === "line" && (
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey={chart.xKey} angle={-45} textAnchor="end" height={60} type="category" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey={chart.yKey} stroke="#10b981" />
                </LineChart>
              )}
              {chart.chartType === "area" && (
                <AreaChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey={chart.xKey} angle={-45} textAnchor="end" height={80} type="category" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey={chart.yKey}
                    stroke="#6366f1"
                    fill="#a5b4fc"
                  />
                </AreaChart>
              )}
              {chart.chartType === "pie" && (
                <PieChart>
                  <Pie
                    data={data}
                    dataKey={chart.yKey}
                    nameKey={chart.xKey}
                    label={data.length < 10 ? renderPieLabel:null}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    isAnimationActive={true}
                  >
                    {data.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
      ))}
    </GridLayout>
   
  );
}
