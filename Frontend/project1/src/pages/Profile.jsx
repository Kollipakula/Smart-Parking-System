// import { useEffect, useState } from "react";

// function Profile() {
//   const userId = localStorage.getItem("userId");
//   const [profile, setProfile] = useState(null);
//   const [history, setHistory] = useState([]);

//   useEffect(() => {
//     if (!userId) return;

//     // Fetch profile
    
//     fetch(`http://localhost:5000/api/users/${userId}`)
//       .then(res => res.json())
//       .then(data => setProfile(data))
//       .catch(err => console.error("Profile fetch error:", err));

//     // Fetch booking history
//     fetch(`http://localhost:5000/api/users/history/${userId}`)
//       .then(res => res.json())
//       .then(data => setHistory(data))
//       .catch(err => console.error("History fetch error:", err));
//   }, [userId]);

//   return (
//     <div className="min-h-screen flex flex-col items-center p-8 text-white bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
//       {/* Profile Card */}
//       <div className="w-full max-w-2xl p-6 rounded-2xl mb-10
//                       bg-white/10 backdrop-blur-lg shadow-xl border border-white/20">
//         <h1 className="text-4xl font-bold text-yellow-300 drop-shadow-lg mb-4 text-center">
//           👤 Profile & Settings
//         </h1>

//         {profile ? (
//           <div className="text-center">
//             <h2 className="text-2xl font-semibold text-purple-300 mb-2">
//               Hello, {profile.name}
//             </h2>
//             <p className="text-gray-300">📧 {profile.email}</p>
//             <p className="text-gray-400 mt-1">
//               Joined: {new Date(profile.createdAt).toLocaleDateString()}
//             </p>
//           </div>
//         ) : (
//           <p className="text-gray-400 text-center">Loading profile...</p>
//         )}
//       </div>

//       {/* Booking History */}
//       <div className="w-full max-w-4xl">
//         <h2 className="text-3xl font-semibold text-yellow-200 mb-6 text-center">
//           📖 Booking History
//         </h2>

//         {history.length > 0 ? (
//           <div className="grid md:grid-cols-2 gap-6">
//             {history.map((item, index) => (
//               <div
//                 key={index}
//                 className="p-5 rounded-2xl bg-white/10 backdrop-blur-lg shadow-lg border border-white/20 
//                            hover:scale-105 transform transition duration-300"
//               >
//                 <h3 className="text-xl font-bold text-cyan-300 mb-2">
//                   Slot: {item.slotId} ({item.location})
//                 </h3>
//                 <p className="text-gray-300">
//                   <span className="font-semibold">Booked At:</span>{" "}
//                   {new Date(item.bookedAt).toLocaleString()}
//                 </p>
//                 <p className="text-gray-300">
//                   <span className="font-semibold">Expires At:</span>{" "}
//                   {new Date(item.expiresAt).toLocaleString()}
//                 </p>
//                 <p className="text-gray-300">
//                   <span className="font-semibold">Cost:</span> ₹{item.cost}
//                 </p>
//                 <p
//                   className={`mt-2 font-semibold ${
//                     item.status === "Active" ? "text-green-400" : "text-red-400"
//                   }`}
//                 >
//                   Status: {item.status}
//                 </p>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p className="text-gray-400 text-center">No booking history available.</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Profile;


import { useEffect, useState } from "react";
import bgImage from "../assets/Car1.jpg";

function Profile() {
  const userId = localStorage.getItem("userId");
  const [profile, setProfile] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!userId) return;

    // Fetch profile
    fetch(`http://localhost:5000/api/users/${userId}`)
      .then(res => res.json())
      .then(data => setProfile(data))
      .catch(err => console.error("Profile fetch error:", err));

    // Fetch booking history
    fetch(`http://localhost:5000/api/users/history/${userId}`)
      .then(res => res.json())
      .then(data => setHistory(data))
      .catch(err => console.error("History fetch error:", err));
  }, [userId]);

  return (
    <div
      className="min-h-screen flex flex-col items-center p-8 text-white relative bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      {/* Profile Card */}
      <div className="relative w-full max-w-2xl p-6 rounded-2xl mb-10
                      bg-white/10 backdrop-blur-xl shadow-xl border border-white/20 z-10">
        <h1 className="text-4xl font-bold text-cyan-300 drop-shadow-lg mb-4 text-center">
          👤 Profile & Settings
        </h1>

        {profile ? (
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-purple-200 mb-2">
              Hello, {profile.name}
            </h2>
            <p className="text-gray-300">📧 {profile.email}</p>
            <p className="text-gray-400 mt-1">
              Joined: {new Date(profile.createdAt).toLocaleDateString()}
            </p>
          </div>
        ) : (
          <p className="text-gray-400 text-center">Loading profile...</p>
        )}
      </div>

      {/* Booking History */}
      <div className="relative z-10 w-full max-w-4xl">
        <h2 className="text-3xl font-semibold text-cyan-200 mb-6 text-center">
          📖 Booking History
        </h2>

        {history.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {history.map((item, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-white/10 backdrop-blur-xl shadow-lg border border-white/20 
                           hover:scale-105 transform transition duration-300"
              >
                <h3 className="text-xl font-bold text-cyan-300 mb-2">
                  Slot: {item.slotId} ({item.location})
                </h3>
                <p className="text-gray-300">
                  <span className="font-semibold">Booked At:</span>{" "}
                  {new Date(item.bookedAt).toLocaleString()}
                </p>
                <p className="text-gray-300">
                  <span className="font-semibold">Expires At:</span>{" "}
                  {new Date(item.expiresAt).toLocaleString()}
                </p>
                <p className="text-gray-300">
                  <span className="font-semibold">Cost:</span> ₹{item.cost}
                </p>
                <p
                  className={`mt-2 font-semibold ${
                    item.status === "Active" ? "text-green-400" : "text-red-400"
                  }`}
                >
                  Status: {item.status}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-center">No booking history available.</p>
        )}
      </div>
    </div>
  );
}

export default Profile;
