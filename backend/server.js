const express = require("express");
const cors = require("cors");
const profileRoutes = require("./routes/profile");

require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");

const app = express();

app.use(cors());
app.use(express.json());


connectDB();

app.get("/", (req, res) => {
  res.send("AI Recruiter Backend Running");
});

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});