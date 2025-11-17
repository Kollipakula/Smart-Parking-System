// function Home() {
//   return (
//     <div className="text-center">
//       <h1 className="text-4xl font-bold text-cyan-300 drop-shadow-lg mb-4">
//         Welcome to Smart Parking 
//       </h1>
//       <p className="text-lg text-gray-300">
//         Book your parking slots with ease, manage your bookings, and get your QR pass instantly.
//       </p>
//     </div>
//   );
// }

// export default Home;
function Home() {
  return (
    <div className="flex flex-col items-center text-center p-10 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-lg">
      <h1 className="text-5xl font-extrabold text-cyan-300 mb-4 drop-shadow-[0_0_15px_#00ffff90]">
         Welcome to Smart Parking
      </h1>
      <p className="text-lg text-gray-300 max-w-2xl mb-8">
        Simplify your parking experience with real-time slot availability, easy bookings,
        and secure digital QR passes — all in one place.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-6 w-full max-w-4xl">
        <div className="p-6 bg-white/10 rounded-xl border border-white/20 shadow-md hover:scale-105 transition">
          <h3 className="text-2xl font-semibold text-cyan-400 mb-2">📍 Easy Booking</h3>
          <p className="text-gray-300 text-sm">
            Find and book parking slots instantly with a single click.
          </p>
        </div>
        <div className="p-6 bg-white/10 rounded-xl border border-white/20 shadow-md hover:scale-105 transition">
          <h3 className="text-2xl font-semibold text-cyan-400 mb-2">🎟️ QR Pass</h3>
          <p className="text-gray-300 text-sm">
            Get your digital QR parking pass instantly upon booking.
          </p>
        </div>
        <div className="p-6 bg-white/10 rounded-xl border border-white/20 shadow-md hover:scale-105 transition">
          <h3 className="text-2xl font-semibold text-cyan-400 mb-2">⚡ EV & Accessibility</h3>
          <p className="text-gray-300 text-sm">
            Special slots for EV charging and accessible parking.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
