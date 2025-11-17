Smart Parking Based Booking System
MERN Stack | Real-Time & Future Booking | Admin Dashboard | QR Pass | PDF Receipt

A smart, automated parking slot management system built using MERN stack, supporting real-time & scheduled (future) slot bookings. The system includes dynamic pricing, EV slot support, PDF receipts, and an intuitive admin dashboard.

📌 Features
👤 User Features

🔐 User Authentication (Signup/Login)

📍 Real-time slot availability

🕒 Future Slot Booking (select start time)

⚡ EV slot & charging add-on

♿ Disabled parking preference

🔄 Extend booking (+15 minutes)

❌ Cancel booking

🎟️ QR Pass for entry verification

📄 Downloadable PDF receipt

👤 Profile section

🛠 Admin Features

📊 Interactive Admin Dashboard

📈 Charts showing occupancy, usage & slot distribution

🚗 View all slots & booking details

🌐 Manage users/slots

🔐 Admin Login (JWT)

🧩 Tech Stack
Frontend

React (Vite)

Tailwind CSS

Axios

Recharts

jsPDF + html2canvas (PDF generation)

Backend

Node.js

Express.js

MongoDB + Mongoose

JWT Authentication

QRCode Library

API Endpoints

Auth
| Method | Endpoint         | Description   |
| ------ | ---------------- | ------------- |
| POST   | /api/auth/signup | Register user |
| POST   | /api/auth/login  | Login user    |

Slots
| Method | Endpoint                  | Description    |
| ------ | ------------------------- | -------------- |
| GET    | /api/slots                | Get all slots  |
| POST   | /api/slots/book           | Book slot      |
| PUT    | /api/slots/extend/:slotId | Extend booking |
| DELETE | /api/slots/cancel/:slotId | Cancel booking |

Admin
| Method | Endpoint             | Description     |
| ------ | -------------------- | --------------- |
| POST   | /api/admin/login     | Admin login     |
| GET    | /api/admin/dashboard | Dashboard stats |

🏁 Conclusion

This Smart Parking System provides a fully automated, modern and scalable solution for real-world parking management. It incorporates intelligent booking, dynamic pricing, admin control, future-scheduling and verification systems to ensure smooth user experience and operational efficiency.
