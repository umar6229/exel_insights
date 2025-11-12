'use client';
import { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import ReactECharts from 'echarts-for-react';

export default function ChartRenderer({ data, charts, onAddChart, onRemoveChart, width = 400, height = 300 }) {
  const [chartType, setChartType] = useState("bar");

  const renderChart = (chart, idx) => {
    switch (chart.type) {
      case "bar":
        return (
          <ResponsiveContainer width="100%" height={height}>
            <BarChart data={data} key={idx} style={{width:"1120px"}}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={chart.x} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey={chart.y} fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        );
      case "line":
        return (
          <ResponsiveContainer width="100%" height={height}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={chart.x} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey={chart.y} stroke="#82ca9d" />
            </LineChart>
          </ResponsiveContainer>
        );
      case "pie":
        return (
          <ResponsiveContainer width="100%" height={height}>
            <PieChart>
              <Pie data={data} dataKey={chart.y} nameKey={chart.x} cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );
      case "treemap":
        return (
          <ReactECharts
            option={{ series: [{ type: "treemap", data: data.map((d) => ({ name: d[chart.x], value: d[chart.y] })) }] }}
            style={{ height, width: "100%" }}
          />
        );
      default:
        return <p>Unsupported chart</p>;
    }
  };

  return (
    <div>
      <div className="flex space-x-2 mb-4">
        <select value={chartType} onChange={(e) => setChartType(e.target.value)}>
          <option value="bar">Bar</option>
          <option value="line">Line</option>
          <option value="pie">Pie</option>
          <option value="treemap">Treemap</option>
        </select>
        <button
          className="px-3 py-1 bg-blue-600 text-white rounded"
          onClick={() => {
            if (!data || data.length === 0) return;
            const keys = Object.keys(data[0]);
            onAddChart({ type: chartType, x: keys[0], y: keys[1] });
          }}
        >
          Add Chart
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {charts.map((chart, idx) => (
          <div key={idx} className="p-2 border rounded bg-white" style={{ minWidth: 0, minHeight: 0, width: width, height: height }}>
            {renderChart(chart, idx)}
            <button
              className="mt-2 px-2 py-1 bg-red-600 text-white rounded"
              onClick={() => onRemoveChart(idx)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}