const express = require("express");

const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();


const cors = require("cors");

const allowedOrigins = [
  "http://localhost:5173",
  "https://public-infrastructure-reporting-sys-two.vercel.app"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));


app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.send("Public Infrastructure Reporting API Running");
});
// Backend Wake-up Route
app.get("/api/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is working successfully"
  });
});
// API Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/complaints", require("./routes/complaintRoutes"));
app.use("/api/upload", require("./routes/uploadRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});