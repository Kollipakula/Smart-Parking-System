
// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import bgImage from "../assets/Car1.jpg"; // ✅ same background as Login

// function Signup() {
//   const navigate = useNavigate();
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post("http://localhost:5000/api/auth/signup", {
//         name,
//         email,
//         password,
//       });
//       alert("✅ Signup successful! Please login.");
//       navigate("/login");
//     } catch (err) {
//       alert(err.response?.data?.message || "❌ Something went wrong");
//     }
//   };

//   return (
//     <div
//       className="relative w-full h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat text-white"
//       style={{
//         backgroundImage: `url(${bgImage})`,
//       }}
//     >
//       {/* 🔹 Overlay */}
//       <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

//       {/* 🔹 Main Content */}
//       <div className="relative z-10 flex flex-col md:flex-row items-center justify-center w-full max-w-6xl mx-auto px-6 sm:px-8 py-8 sm:py-12">

//         {/* Left Section: Signup Form */}
//         <div className="w-full md:w-1/2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-[0_0_40px_rgba(0,255,255,0.3)] p-8 sm:p-10 m-4">
//           <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-cyan-300 mb-6">
//              Smart Parking Based Booking System
//           </h1>
//           <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-cyan-200 text-center">
//             Create Account
//           </h2>

//           <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//             <input
//               className="p-3 rounded-lg bg-white/20 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
//               placeholder="Username"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//             />
//             <input
//               className="p-3 rounded-lg bg-white/20 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
//               placeholder="Email"
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//             <input
//               className="p-3 rounded-lg bg-white/20 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
//               placeholder="Password"
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />

//             <button className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:shadow-[0_0_15px_#0ff,0_0_30px_#f0f] text-white font-bold py-3 rounded-lg mt-4 transition-all duration-300">
//               Sign Up
//             </button>
//           </form>

//           <p className="mt-4 text-white text-center text-sm sm:text-base">
//             Already have an account?{" "}
//             <span
//               className="underline text-cyan-300 cursor-pointer hover:text-purple-300"
//               onClick={() => navigate("/login")}
//             >
//               Login
//             </span>
//           </p>
//         </div>

//         {/* Right Section: Features */}
//         <div className="w-full md:w-1/2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-[0_0_40px_rgba(255,0,255,0.3)] p-8 sm:p-10 m-4">
//           <h3 className="text-2xl sm:text-3xl font-bold text-purple-200 mb-6 text-center md:text-left">
//             Why Choose Us?
//           </h3>
//           <ul className="space-y-4 text-cyan-200 font-medium text-base sm:text-lg md:text-xl">
//             <li>• Dedicated EV Parking Slots</li>
//             <li>• Flexible 15-Minute Grace Period</li>
//             <li>• Intelligent Slot Recommendations</li>
//             <li>• Dynamic Pricing & Incentives</li>
//             <li>• QR Code Entry & Exit System</li>
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Signup;
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/Car1.jpg";

function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/signup", {
        name,
        email,
        password,
      });
      alert("✅ Signup successful! Please login.");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "❌ Something went wrong");
    }
  };

  return (
    <div
      className="relative w-full h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat text-white"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* 🔹 Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      {/* 🔹 Main Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center w-full max-w-6xl mx-auto px-6 sm:px-8 py-8 sm:py-12">
        {/* Left Section: Signup Form */}
        <div className="w-full md:w-1/2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-[0_0_40px_rgba(0,255,255,0.3)] p-8 sm:p-10 m-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-cyan-300 mb-6">
            🚗 Smart Parking Based Booking System
          </h1>
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-cyan-200 text-center">
            Create Account
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              className="p-3 rounded-lg bg-white/20 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
              placeholder="Username"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              className="p-3 rounded-lg bg-white/20 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              className="p-3 rounded-lg bg-white/20 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:shadow-[0_0_15px_#0ff,0_0_30px_#f0f] text-white font-bold py-3 rounded-lg mt-4 transition-all duration-300">
              Sign Up
            </button>
          </form>

          {/* User and Admin Links */}
          <div className="mt-4 text-white text-center text-sm sm:text-base space-y-2">
            <p>
              Already have an account?{" "}
              <span
                className="underline text-cyan-300 cursor-pointer hover:text-purple-300"
                onClick={() => navigate("/login")}
              >
                Login
              </span>
            </p>
            <p>
              👨‍💼 Are you an Admin?{" "}
              <span
                className="underline text-purple-300 cursor-pointer hover:text-cyan-300"
                onClick={() => navigate("/admin/login")}
              >
                Admin Login
              </span>
            </p>
          </div>
        </div>

        {/* Right Section: Features */}
        <div className="w-full md:w-1/2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-[0_0_40px_rgba(255,0,255,0.3)] p-8 sm:p-10 m-4">
          <h3 className="text-2xl sm:text-3xl font-bold text-purple-200 mb-6 text-center md:text-left">
            Why Choose Us?
          </h3>
          <ul className="space-y-4 text-cyan-200 font-medium text-base sm:text-lg md:text-xl">
            <li>• Dedicated EV Parking Slots</li>
            <li>• Flexible 15-Minute Grace Period</li>
            <li>• Intelligent Slot Recommendations</li>
            <li>• Dynamic Pricing & Incentives</li>
            <li>• QR Code Entry & Exit System</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Signup;

//qr code for same user must be the sum of both 
//take the starting time 
//confirm dynamic

//bike number in future 