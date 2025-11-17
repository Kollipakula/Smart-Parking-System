import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["#00ffff", "#9b59b6"]; // Booked, Available

export default function SlotStatsChart({ data }) {
  // ✅ Fix: compute available count safely
  const available = data.total - data.booked;

  const formattedData = [
    { name: "Booked", value: data.booked },
    { name: "Available", value: available },
  ];

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-xl shadow-lg w-full md:w-1/2 mx-auto">
      <h2 className="text-xl font-semibold text-cyan-300 mb-4 text-center">
        Slot Occupancy Overview
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={formattedData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            fill="#8884d8"
            paddingAngle={5}
            dataKey="value"
            label={({ name, value }) => `${name}: ${value}`}
          >
            {formattedData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value, name) => [`${value}`, `${name}`]}
            contentStyle={{
              backgroundColor: "rgba(0,0,0,0.7)",
              borderRadius: "8px",
              border: "1px solid #00ffff",
              color: "#fff",
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
