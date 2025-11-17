// // components/ResetPassword.js
// import { useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";

// function ResetPassword() {
//   const { token } = useParams();
//   const navigate = useNavigate();
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");

//   const handleReset = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post(`http://localhost:5000/api/auth/reset-password/${token}`, {
//         password,
//       });
//       setMessage("✅ Password reset successful! Redirecting to login...");
//       setTimeout(() => navigate("/login"), 2000);
//     } catch (err) {
//       setMessage("❌ " + (err.response?.data?.msg || "Reset failed."));
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#0a0f2c] via-[#1b103f] to-[#2c0d4f] text-white">
//       <header className="text-center py-6 border-b border-white/10 backdrop-blur-md">
//         <h1 className="text-3xl md:text-4xl font-bold tracking-wide flex items-center justify-center gap-2 text-cyan-300">
//           🚗 Smart Parking Based Booking System
//         </h1>
//       </header>

//       <div className="flex items-center justify-center px-4 py-12">
//         <div className="w-full max-w-xl bg-gradient-to-br from-[#1a1f35] to-[#2b2f44] rounded-3xl shadow-[0_0_20px_rgba(0,255,255,0.2)] p-10 border border-white/10 backdrop-blur-md">
//           <h2 className="text-3xl font-bold mb-6 text-cyan-200 text-center">Reset Password</h2>

//           <form onSubmit={handleReset} className="flex flex-col gap-4">
//             <input
//               type="password"
//               placeholder="Enter new password"
//               className="p-3 rounded-lg bg-white/10 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//             <button className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:shadow-[0_0_15px_#0ff,0_0_30px_#f0f] text-white font-bold py-3 rounded-lg mt-2 transition-all duration-300">
//               Reset Password
//             </button>
//           </form>

//           {message && (
//             <p className="mt-4 text-center text-sm text-cyan-300">{message}</p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ResetPassword;
// components/ResetPassword.js
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import bgImage from "../assets/Car1.jpg"; // ✅ Add your same dashboard background

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:5000/api/auth/reset-password/${token}`, {
        password,
      });
      setMessage("✅ Password reset successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setMessage("❌ " + (err.response?.data?.msg || "Reset failed."));
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col items-center justify-center text-white"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* Overlay for better contrast */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      <header className="relative text-center py-6 mb-4">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide text-cyan-300 drop-shadow-[0_0_15px_#00ffff90]">
          🚗 Smart Parking Based Booking System
        </h1>
      </header>

      <div className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-[0_0_30px_rgba(0,255,255,0.25)]">
        <h2 className="text-3xl font-bold text-center text-cyan-300 mb-6">
          🔒 Reset Password
        </h2>

        <form onSubmit={handleReset} className="flex flex-col gap-5">
          <input
            type="password"
            placeholder="Enter new password"
            className="p-3 rounded-lg bg-white/10 text-white placeholder-gray-300 focus:outline-none 
                       focus:ring-2 focus:ring-cyan-400 border border-white/20 transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            className="bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-500 hover:to-blue-700 
                       shadow-[0_0_15px_rgba(0,255,255,0.4)] font-semibold text-white py-3 rounded-lg 
                       transition-all duration-300 hover:scale-105"
          >
            Reset Password
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center text-cyan-200 text-sm">{message}</p>
        )}
      </div>
    </div>
  );
}

export default ResetPassword;

