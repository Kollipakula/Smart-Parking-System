// import { Routes, Route } from "react-router-dom";

// import Signup from "./components/Signup";
// import "./App.css";
// import Login from "./components/Login";
// import ForgotPassword from "./components/ForgotPassword";
// import ResetPassword from "./components/ResetPassword";
// import Dashboard from "./pages/Dashboard";


// function App() {
//   return (
//     <div className="app-container">
//       {/* Header/Navbar */}
     

//       {/* Routes */}
//       <div className="content">
//         <Routes>
//           <Route path="/" element={<Signup />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/forgot-password" element={<ForgotPassword/>} />
//           <Route path="/reset-password/:token" element={<ResetPassword/>} /> {/* ✅ */}
//           <Route path="/dashboard" element={<Dashboard />} />

//         </Routes>
//       </div>
//     </div>
//   );
// }

// export default App;
import { Routes, Route } from "react-router-dom";
import Signup from "./components/Signup";
import Login from "./components/Login";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import Dashboard from "./pages/Dashboard";

// 🆕 Admin Components
import AdminLogin from "./admin/AdminLogin";
// import AdminSignup from "./admin/AdminSignup";
import AdminDashboard from "./admin/AdminDashboard";

import "./App.css";

function App() {
  return (
    <div className="app-container">
      <div className="content">
        <Routes>
          {/* User Routes */}
          <Route path="/" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Admin Routes */}
          {/* <Route path="/admin/signup" element={<AdminSignup />} /> */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
