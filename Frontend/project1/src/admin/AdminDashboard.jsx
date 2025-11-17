import { useEffect, useState } from "react";
import { getDashboard } from "./api/adminAPi";
import { useNavigate } from "react-router-dom";
import SlotStatsChart from "../components/SlotStatsChart";

function AdminDashboard() {
  const [summary, setSummary] = useState(null);
  const [slots, setSlots] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await getDashboard();
        setSummary(res.data.summary);
        setSlots(res.data.slots);
      } catch (err) {
        console.error("Error fetching dashboard:", err);
        navigate("/admin/login");
      }
    };
    fetchDashboard();
  }, []);

  if (!summary)
    return (
      <p className="text-center text-cyan-300 mt-20">
        Loading dashboard...
      </p>
    );

  return (
    <div
      className="relative min-h-screen w-full bg-[url('/src/assets/Car1.jpg')] bg-cover bg-center bg-no-repeat bg-fixed text-white"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md"></div>

      {/* Main Content */}
      <div className="relative z-10 p-10 min-h-screen flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-cyan-300">
            🧭 Admin Dashboard
          </h1>
          <button
            onClick={() => {
              localStorage.removeItem("adminToken");
              navigate("/admin/login");
            }}
            className="bg-gradient-to-r from-cyan-400 to-purple-500 px-4 py-2 rounded-lg font-semibold hover:scale-105 transition"
          >
            Logout
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-xl border border-cyan-400 p-6 rounded-xl text-center">
            <h2 className="text-2xl font-bold">{summary.total}</h2>
            <p className="text-gray-300">Total Slots</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xl border border-green-400 p-6 rounded-xl text-center">
            <h2 className="text-2xl font-bold">{summary.booked}</h2>
            <p className="text-gray-300">Booked Slots</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xl border border-purple-400 p-6 rounded-xl text-center">
            <h2 className="text-2xl font-bold">{summary.occupancyRate}%</h2>
            <p className="text-gray-300">Occupancy Rate</p>
          </div>
        </div>

        {/* Chart */}
        <SlotStatsChart data={summary} />

        {/* Slot List */}
        <div className="mt-10 bg-white/10 border border-white/20 backdrop-blur-xl p-6 rounded-xl">
          <h2 className="text-2xl font-semibold text-cyan-300 mb-4">
            All Slots
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-gray-300">
              <thead>
                <tr className="bg-white/10">
                  <th className="px-4 py-2">Slot ID</th>
                  <th className="px-4 py-2">Type</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Booked By</th>
                </tr>
              </thead>
              <tbody>
                {slots.map((slot) => (
                  <tr key={slot._id} className="border-b border-gray-600/40">
                    <td className="px-4 py-2">{slot.slotId}</td>
                    <td className="px-4 py-2 capitalize">{slot.type}</td>
                    <td
                      className={`px-4 py-2 ${
                        slot.status === "available"
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {slot.status}
                    </td>
                    <td className="px-4 py-2">
                      {slot.bookedBy ? slot.bookedBy.name : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
