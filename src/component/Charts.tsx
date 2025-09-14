"use client";
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip,
  LineChart, Line, CartesianGrid
} from "recharts";
import { MockReport } from "../utils/MockReport";

const COLORS = ["#22c55e", "#f97316", "#248ebcff"]; // green, orange, blue

export default function Charts() {  
  return (
    <div className="grid md:grid-cols-2 gap-6 mt-8 p-10">
      {/* Pie Chart */}
      <div className=" p-4 shadow rounded-xl">
        <h3 className="text-md font-medium mb-2">{MockReport.charts.pie.title}</h3>
        <PieChart width={250} height={250}>
          <Pie
            data={MockReport.charts.pie.data}
            dataKey="value"
            nameKey="name"
            outerRadius={80}
            fill="#8884d8"
            label
          >
            {MockReport.charts.pie.data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </div>

      {/* Bar Chart */}
      <div className=" p-4 shadow rounded-xl">
        <h3 className="text-md font-medium mb-2">{MockReport.charts.bar.title}</h3>
        <BarChart width={300} height={250} data={MockReport.charts.bar.data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#2563eb" />
        </BarChart>
      </div>

      {/* Line Chart */}
      <div className=" p-4 shadow rounded-xl md:col-span-2">
        <h3 className="text-md font-medium mb-2">{MockReport.charts.line.title}</h3>
        <LineChart width={600} height={300} data={MockReport.charts.line.data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#16a34a" strokeWidth={2} />
        </LineChart>
      </div>
    </div>
  );
}
