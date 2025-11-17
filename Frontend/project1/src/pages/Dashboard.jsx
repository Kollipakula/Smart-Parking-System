

import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import axios from "axios";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import Home from "./Home";
import Profile from "./Profile";
import bgImage from "../assets/Car1.jpg";

function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("home");
  const [collapsed, setCollapsed] = useState(false);

  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);

  const [hours, setHours] = useState(2);
  const [isDisabled, setIsDisabled] = useState(false);
  const [needsCharging, setNeedsCharging] = useState(false);
  const [filter, setFilter] = useState("All");
  const [bookingDetails, setBookingDetails] = useState(null);

  // NEW — Start time input (default: now)
  const [startTime, setStartTime] = useState(() => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  });

  // Confirm Modal
  const [confirmModal, setConfirmModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [totalCost, setTotalCost] = useState(0);

  const receiptRef = useRef(null);

  const userId = localStorage.getItem("userId");
  const API = axios.create({ baseURL: "http://localhost:5000/api" });

  // Fetching slots
  const fetchSlots = async () => {
    try {
      setLoading(true);
      const res = await API.get("/slots");
      setSlots(res.data);
    } catch (err) {
      console.error("Error fetching slots:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === "book") fetchSlots();
  }, [activeTab]);

  // --- Helpers ---
  const parseLocalISO = (iso) => new Date(iso);

  // OPEN MODAL — calculate cost (client-side preview)
  const openConfirmModal = (slot) => {
    // Base: slot.pricePerHour * hours
    let cost = (slot.pricePerHour || 50) * Number(hours || 0);

    // EV charging extra: ₹20 per hour ONLY if EV slot + charging selected
    if (slot.type === "ev" && needsCharging) {
      cost += 20 * Number(hours || 0);
    }

    // Disabled discount: 20%
    if (isDisabled) cost *= 0.8;

    // Round to nearest integer (optional)
    cost = Math.round(cost);

    setTotalCost(cost);
    setSelectedSlot(slot);
    setConfirmModal(true);
  };

  // CONFIRM BOOKING
  const confirmBooking = async () => {
    if (!selectedSlot) return;

    // Prevent past bookings
    const chosenStart = parseLocalISO(startTime);
    const now = new Date();
    if (chosenStart < now) {
      alert("Please pick a start time in the future.");
      return;
    }

    try {
      const res = await API.post("/slots/book", {
        userId,
        slotId: selectedSlot.slotId,
        hours,
        isDisabled,
        needsCharging,
        startTime, // sent to backend
        vehicleType: needsCharging ? "ev" : "regular",
      });

      // Use backend values if present; fallback to client preview
      setBookingDetails({
        slotId: res.data.slotId,
        cost: res.data.cost ?? totalCost,
        // Show the exact start time used (from input)
        startAt: startTime,
        expiresAt: res.data.expiresAt,
        qrCode: res.data.qrCode,
        location: selectedSlot.location || "",
        type: selectedSlot.type,
      });

      fetchSlots();
      setConfirmModal(false);
      setSelectedSlot(null);
    } catch (err) {
      alert(`❌ Booking failed: ${err.response?.data?.message || err.message}`);
      setConfirmModal(false);
    }
  };

  // Cancel
  const handleCancelSlot = async (slotId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;
    try {
      await API.delete(`/slots/cancel/${slotId}`, { data: { userId } });
      alert("❌ Booking cancelled");
      fetchSlots();
      setBookingDetails(null);
    } catch (err) {
      alert(`⚠️ Cancel failed: ${err.response?.data?.message || err.message}`);
    }
  };

  // Extend
  const handleExtendSlot = async (slotId) => {
    if (!window.confirm(`Extend your booking by 15 minutes?`)) return;
    try {
      const res = await API.put(`/slots/extend/${slotId}`, { userId, hours });
      alert(`⏳ Extended! New expiry: ${new Date(res.data.expiresAt).toLocaleString()}`);
      fetchSlots();
    } catch (err) {
      alert(`⚠️ Extend failed: ${err.response?.data?.message || err.message}`);
    }
  };

  // Filter slots
  const filteredSlots = slots.filter((slot) => {
    if (filter === "All") return true;
    if (filter === "Regular") return slot.type === "regular";
    if (filter === "EV") return slot.type === "ev";
    if (filter === "Disabled") return slot.type === "disabled";
    return true;
  });

  const navItems = [
    { key: "home", label: "Home", icon: "🏠" },
    { key: "book", label: "Book Slot", icon: "📍" },
    { key: "profile", label: "Profile", icon: "👤" },
  ];

  // PDF Download (beautiful receipt)
  const downloadReceipt = async () => {
    if (!bookingDetails) return;

    // Temporarily ensure white bg for crisp PDF capture
    const node = receiptRef.current;
    if (!node) return;

    const canvas = await html2canvas(node, {
      scale: 2,
      backgroundColor: "#0b122b", // dark bg so it looks like card
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "pt", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // margins
    const margin = 40;
    const imgWidth = pageWidth - margin * 2;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", margin, margin, imgWidth, imgHeight);
    pdf.save(`Parking_Receipt_${bookingDetails.slotId}.pdf`);
  };

  return (
    <div
      className="relative min-h-screen w-full flex flex-row text-white bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-0"></div>

      {/* SIDEBAR */}
      <aside
        className={`${
          collapsed ? "w-20" : "w-64"
        } h-screen p-4 flex flex-col justify-between transition-all duration-300
        bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg relative z-10`}
      >
        <div>
          <div className="flex items-center justify-between mb-8">
            {!collapsed && (
              <h2 className="text-xl font-extrabold text-cyan-300 tracking-wide">
                🚗 Smart Parking
              </h2>
            )}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-2 rounded-lg hover:bg-white/20 transition"
            >
              {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </button>
          </div>

          <nav className="space-y-2">
            {navItems.map((tab) => (
              <button
                key={tab.key}
                className={`flex items-center gap-3 w-full py-2 px-3 rounded-lg transition-all duration-200 ${
                  activeTab === tab.key
                    ? "bg-cyan-500 text-black font-semibold shadow-md"
                    : "hover:bg-white/20"
                }`}
                onClick={() => {
                  setActiveTab(tab.key);
                  if (tab.key !== "book") setBookingDetails(null);
                }}
              >
                <span className="text-lg">{tab.icon}</span>
                {!collapsed && <span>{tab.label}</span>}
              </button>
            ))}
          </nav>
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("userId");
            navigate("/login");
          }}
          className="w-full bg-gradient-to-r from-cyan-400 to-purple-500 py-2 rounded-lg font-bold hover:scale-105 transition-transform hover:shadow-[0_0_15px_#0ff,0_0_30px_#f0f]"
        >
          {!collapsed ? "Logout" : "🚪"}
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-10 overflow-y-auto relative z-10">
        {activeTab === "home" && <Home />}

        {activeTab === "book" && (
          <div>
            <h1 className="text-4xl font-bold text-purple-300 mb-6 drop-shadow-lg">
              📍 Book a Parking Slot
            </h1>

            {/* CONTROLS */}
            <div className="mb-6 flex flex-wrap gap-4 items-center text-cyan-300">
              {/* Filter */}
              <div className="relative group">
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="bg-[#0d132d]/90 text-cyan-300 border border-cyan-500 rounded-xl px-4 py-2 
                    shadow-[0_0_10px_rgba(0,255,255,0.3)] focus:outline-none focus:ring-2 focus:ring-cyan-400 
                    hover:shadow-[0_0_15px_rgba(0,255,255,0.6)] transition-all duration-300 appearance-none pr-8 cursor-pointer"
                >
                  <option value="All">🔹 All Slots</option>
                  <option value="Regular">🚗 Regular</option>
                  <option value="EV">⚡ EV</option>
                  <option value="Disabled">♿ Disabled</option>
                </select>
                <div className="absolute right-3 top-3 text-cyan-400 pointer-events-none transition-transform duration-300">
                  ▼
                </div>
              </div>

              {/* Hours */}
              <input
                type="number"
                min={1}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="bg-[#0d132d]/90 text-cyan-300 border border-cyan-500 px-4 py-2 rounded-xl w-28"
                placeholder="Hours"
              />

              {/* Start Time */}
              <input
                type="datetime-local"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                min={new Date().toISOString().slice(0, 16)}
                className="bg-[#0d132d]/90 text-cyan-300 border border-cyan-500 px-4 py-2 rounded-xl"
              />

              {/* Checkboxes */}
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={isDisabled}
                  onChange={(e) => setIsDisabled(e.target.checked)}
                  className="accent-cyan-400"
                />
                Disabled Access ♿
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={needsCharging}
                  onChange={(e) => setNeedsCharging(e.target.checked)}
                  className="accent-cyan-400"
                />
                Needs Charging 🔋
              </label>
            </div>

            {/* SLOTS GRID */}
            {loading ? (
              <p>Loading slots...</p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredSlots.map((slot) => (
                  <div
                    key={slot.slotId}
                    className={`p-6 rounded-xl shadow-lg border text-center transition hover:scale-105
                      ${
                        slot.status === "available"
                          ? "bg-[#1a1f35]/90 border-cyan-400 hover:shadow-cyan-500/40"
                          : "bg-[#2c0d4f]/90 border-red-400 opacity-70"
                      }`}
                  >
                    <p className="text-2xl font-bold">{slot.slotId}</p>
                    <p
                      className={`mt-2 font-semibold ${
                        slot.status === "available" ? "text-cyan-300" : "text-red-400"
                      }`}
                    >
                      {slot.status === "available" ? "Available" : "Occupied"}
                    </p>

                    {slot.type === "disabled" && <p className="text-pink-400">♿ Priority</p>}
                    {slot.type === "ev" && <p className="text-green-400">⚡ EV Slot</p>}

                    {slot.status === "available" && (
                      <button
                        onClick={() => openConfirmModal(slot)}
                        className="mt-3 bg-blue-500 px-3 py-1 rounded-lg hover:bg-blue-600 w-full"
                      >
                        Book
                      </button>
                    )}

                    {slot.status === "booked" && slot.bookedBy === userId && (
                      <div className="mt-3 space-y-2">
                        <button
                          onClick={() => handleExtendSlot(slot.slotId)}
                          className="bg-yellow-500 px-3 py-1 rounded-lg hover:bg-yellow-600 w-full"
                        >
                          Extend
                        </button>
                        <button
                          onClick={() => handleCancelSlot(slot.slotId)}
                          className="bg-red-500 px-3 py-1 rounded-lg hover:bg-red-600 w-full"
                        >
                          Cancel
                        </button>
                      </div>
                    )}

                    {slot.status === "booked" && slot.bookedBy !== userId && (
                      <p className="text-sm text-gray-400 mt-3">Booked by another user</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* QR PASS + RECEIPT */}
            {bookingDetails && (
              <div className="mt-10 p-6 bg-[#0b122b]/90 border border-cyan-400 rounded-2xl shadow-xl text-center">
                <div
                  id="receipt-section"
                  ref={receiptRef}
                  className="max-w-xl mx-auto bg-[linear-gradient(135deg,rgba(11,18,43,0.95),rgba(13,19,45,0.95))] rounded-2xl p-6 border border-white/20 shadow-[0_0_30px_rgba(0,255,255,0.2)]"
                >
                  <h2 className="text-2xl font-extrabold text-cyan-300 mb-2 tracking-wide">
                    🎟️ Parking Pass / Receipt
                  </h2>
                  <p className="text-sm text-gray-300 mb-4">Smart Parking Based Booking System</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                    <div>
                      <p className="text-gray-400 text-sm">Slot</p>
                      <p className="text-lg font-semibold text-white">
                        {bookingDetails.slotId} {bookingDetails.location ? `• ${bookingDetails.location}` : ""}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Type</p>
                      <p className="text-lg font-semibold capitalize">{bookingDetails.type || "regular"}</p>
                    </div>

                    <div>
                      <p className="text-gray-400 text-sm">Start Time</p>
                      <p className="text-lg font-semibold">
                        {new Date(bookingDetails.startAt).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Expiry</p>
                      <p className="text-lg font-semibold">
                        {new Date(bookingDetails.expiresAt).toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-gray-400 text-sm">Amount</p>
                      <p className="text-lg font-extrabold text-green-400">₹{bookingDetails.cost}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Reference</p>
                      <p className="text-xs break-all text-gray-300">
                        UID: {userId}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col items-center">
                    <img
                      src={bookingDetails.qrCode}
                      alt="QR Code"
                      className="w-44 h-44 rounded-lg border border-white/20 shadow-[0_0_20px_rgba(0,255,255,0.2)]"
                    />
                    <p className="mt-2 text-xs text-gray-400">
                      Show this QR at the entrance for verification
                    </p>
                  </div>
                </div>

                <button
                  onClick={downloadReceipt}
                  className="mt-6 bg-gradient-to-r from-cyan-400 to-purple-500 px-5 py-2 rounded-lg font-semibold hover:scale-105 transition shadow-[0_0_15px_#0ff,0_0_30px_#f0f]"
                >
                  ⬇️ Download Receipt (PDF)
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === "profile" && <Profile />}
      </main>

      {/* ✅ Booking Confirmation Modal */}
      {confirmModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
          <div className="bg-white/10 border border-cyan-300/40 backdrop-blur-xl rounded-2xl p-8 shadow-lg text-center w-[90%] max-w-md">
            <h2 className="text-2xl font-bold text-cyan-300 mb-4">Confirm Booking</h2>

            <p className="text-gray-200 mb-6">
              Book{" "}
              <span className="text-purple-300 font-semibold">
                Slot {selectedSlot?.slotId}
              </span>{" "}
              from{" "}
              <span className="text-green-300">
                {new Date(startTime).toLocaleString()}
              </span>
              <br />
              for <span className="text-cyan-300">{hours} hour(s)</span>.
              <br />
              <span className="text-green-400 font-semibold">
                Estimated Cost: ₹{totalCost}
              </span>
            </p>

            <div className="flex justify-center gap-6">
              <button
                onClick={confirmBooking}
                className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-6 py-2 rounded-lg transition"
              >
                Confirm
              </button>
              <button
                onClick={() => setConfirmModal(false)}
                className="bg-gray-500/70 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;

