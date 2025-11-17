// // components/ForgotPassword.js
// import { useState } from "react";
// import axios from "axios";

// function ForgotPassword() {
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");

//   const handleForgotPassword = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/forgot-password", {
//         email,
//       });
//       setMessage("✅ Reset link sent! Check your email.");
//     } catch (err) {
//       setMessage("❌ " + (err.response?.data?.msg || "Something went wrong"));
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
//           <h2 className="text-3xl font-bold mb-6 text-cyan-200 text-center">Forgot Password</h2>

//           <form onSubmit={handleForgotPassword} className="flex flex-col gap-4">
//             <input
//               type="email"
//               placeholder="Enter your registered email"
//               className="p-3 rounded-lg bg-white/10 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//             <button className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:shadow-[0_0_15px_#0ff,0_0_30px_#f0f] text-white font-bold py-3 rounded-lg mt-2 transition-all duration-300">
//               Send Reset Link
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

// export default ForgotPassword;
// components/ForgotPassword.js
import { useState } from "react";
import axios from "axios";
import bgImage from "../assets/Car1.jpg"; // ✅ Ensure this file exists in src/assets/

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/forgot-password", { email });
      setMessage("✅ Reset link sent! Check your email.");
    } catch (err) {
      setMessage("❌ " + (err.response?.data?.msg || "Something went wrong"));
    }
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center text-white relative overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />
      {/* Overlay for glass effect contrast */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

      {/* Header */}
      <header className="relative z-10 text-center py-6 w-full border-b border-white/10 bg-black/30 backdrop-blur-md">
        <h1 className="text-3xl md:text-4xl font-bold tracking-wide flex items-center justify-center gap-2 text-cyan-300 drop-shadow-[0_0_10px_#00ffffaa]">
          🚗 Smart Parking Based Booking System
        </h1>
      </header>

      {/* Form Container */}
      <div className="relative z-10 flex items-center justify-center flex-grow w-full px-4 py-12">
        <div className="w-full max-w-xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-[0_0_25px_rgba(0,255,255,0.25)] p-10 transition-all duration-500 hover:shadow-[0_0_35px_rgba(0,255,255,0.4)]">
          <h2 className="text-3xl font-bold mb-6 text-cyan-200 text-center drop-shadow-[0_0_10px_#00ffff77]">
            Forgot Password
          </h2>

          <form onSubmit={handleForgotPassword} className="flex flex-col gap-5">
            <input
              type="email"
              placeholder="Enter your registered email"
              className="p-3 rounded-lg bg-white/20 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:shadow-[0_0_20px_#0ff,0_0_30px_#f0f] text-white font-bold py-3 rounded-lg transition-all duration-300">
              Send Reset Link
            </button>
          </form>

          {message && (
            <p className="mt-4 text-center text-sm text-cyan-300 animate-pulse">
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
