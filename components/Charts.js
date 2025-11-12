"use client";
import { Responsive, WidthProvider } from "react-grid-layout";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

const ResponsiveGridLayout = WidthProvider(Responsive);

export default function Charts({ charts, data, onRemove, onLayoutChange }) {
  if (charts.length === 0) return null;

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  // Default layout config
  const layout = charts.map((chart, i) => ({
    i: i.toString(),
    x: (i % 2) * 6, // two columns
    y: Math.floor(i / 2) * 6,
    w: 6,
    h: 6,
  }));

  const handleChartClick = (dataPoint) => {
  if (!onCrossFilter) return;
  onCrossFilter(dataPoint); // dataPoint is { xKey: value, yKey: value }
};

  const renderChart = (chart, index) => {
    const { chartType, xKey, yKey } = chart;

    switch (chartType) {
      case "line":
        return (
          <LineChart data={data} 
          style={{ width: '100%', maxWidth: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          responsive
          >
            <XAxis dataKey={xKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey={yKey} stroke="#8884d8" />
          </LineChart>
        );
      case "bar":
        return (
          <BarChart data={data} width={500} height={300}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey={yKey} fill="#82ca9d" />
          </BarChart>
        );
      case "pie":
        return (
          <PieChart width={500} height={300}>
            <Pie
              data={data}
              dataKey={yKey}
              nameKey={xKey}
              outerRadius={100}
              fill="#8884d8"
              label
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        );
      default:
        return <p>Unsupported chart type</p>;
    }
  };

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-2">📈 Dashboard</h2>
      <ResponsiveGridLayout
        className="layout"
        layouts={{ lg: layout }}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480 }}
        cols={{ lg: 12, md: 10, sm: 6, xs: 2 }}
        rowHeight={60}
         onLayoutChange={(newLayout) => onLayoutChange(newLayout)}
      >
        {charts.map((chart, index) => (
          <div
            key={index.toString()}
            className="bg-white shadow-md rounded-xl p-4 relative"
          >
            <button
              onClick={() => onRemove(index)}
              className="absolute top-2 right-2 text-red-500 hover:text-red-700"
            >
              ✕
            </button>
            {renderChart(chart, index)}
          </div>
        ))}
      </ResponsiveGridLayout>
    </div>
  );
}
