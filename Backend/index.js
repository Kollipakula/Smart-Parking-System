// const express = require("express");
// const dotenv = require("dotenv");
// const cors = require("cors");
// const connectDB = require("./config/db");
// const slotRoutes = require("./routes/slotRoutes");
// const userRoutes = require("./routes/userRoutes");
// // const adminRoutes = require("./routes/adminRoutes");




// dotenv.config();

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // DB Connection
// connectDB();

// app.use("/api/admin", require("./routes/adminRoutes"));

// // Routes
// app.use("/api/auth", require("./routes/auth"));
// app.use("/api/protected", require("./routes/protected"));
// app.use("/api/slots", slotRoutes);
// app.use("/api/users", userRoutes);
// app.use("/api/admin", adminRoutes);
// // Server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

// Import routes
const slotRoutes = require("./routes/slotRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");
const authRoutes = require("./routes/auth");
const protectedRoutes = require("./routes/protected");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/protected", protectedRoutes);
app.use("/api/slots", slotRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes); // ✅ Only once, not twice!

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));



