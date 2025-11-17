// // components/Login.js
// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const res=await axios.post("http://localhost:5000/api/auth/login", {
//         email,
//         password,
//       });
//       // localStorage.setItem("userId", res.data._id);
//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("userId", res.data.userId);

      
//       alert("✅ Login successful!");
//       navigate("/dashboard");
//     } catch (err) {
//       alert(err.response?.data?.message || "❌ Login failed");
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
//           <h2 className="text-3xl font-bold mb-6 text-cyan-200 text-center">Login</h2>

//           <form onSubmit={handleLogin} className="flex flex-col gap-4">
//             <input
//               type="email"
//               placeholder="Email"
//               className="p-3 rounded-lg bg-white/10 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//             <input
//               type="password"
//               placeholder="Password"
//               className="p-3 rounded-lg bg-white/10 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//             <div className="text-right">
//               <span
//                 className="text-sm text-cyan-300 cursor-pointer hover:text-purple-300"
//                 onClick={() => navigate("/forgot-password")}
//               >
//                 Forgot Password?
//               </span>
//             </div>
//             <button className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:shadow-[0_0_15px_#0ff,0_0_30px_#f0f] text-white font-bold py-3 rounded-lg mt-2 transition-all duration-300">
//               Login
//             </button>
//           </form>

//           <p className="mt-4 text-white text-center">
//             Don’t have an account?{" "}
//             <span
//               className="underline text-cyan-300 cursor-pointer hover:text-purple-300"
//               onClick={() => navigate("/")}
//             >
//               Sign Up
//             </span>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Login;
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/Car1.jpg"; // ✅ Full-screen background image

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.userId);

      alert("✅ Login successful!");
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "❌ Login failed");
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

      {/* 🔹 Content Wrapper */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 sm:px-8">
        {/* Header */}
        <header className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-wide text-cyan-300 drop-shadow-lg">
             Smart Parking Based Booking System
          </h1>
        </header>

        {/* Login Card */}
        <div className="w-full max-w-md p-8 sm:p-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-[0_0_40px_rgba(0,255,255,0.3)]">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-cyan-200 text-center">
            Login
          </h2>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email"
              className="p-3 rounded-lg bg-white/20 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              className="p-3 rounded-lg bg-white/20 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="text-right">
              <span
                className="text-sm text-cyan-300 cursor-pointer hover:text-purple-300"
                onClick={() => navigate("/forgot-password")}
              >
                Forgot Password?
              </span>
            </div>

            <button className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:shadow-[0_0_15px_#0ff,0_0_30px_#f0f] text-white font-bold py-3 rounded-lg mt-2 transition-all duration-300">
              Login
            </button>
          </form>

          <p className="mt-4 text-white text-center text-sm sm:text-base">
            Don’t have an account?{" "}
            <span
              className="underline text-cyan-300 cursor-pointer hover:text-purple-300"
              onClick={() => navigate("/")}
            >
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
