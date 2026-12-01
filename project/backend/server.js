const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import files
const connectDB = require("./config/db");
const jobroute = require("./routes/jobroute");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


// Connect MongoDB
connectDB();

// Routes
app.use("/api/jobs", jobroute);

// First API
app.get("/", (req, res) => {
  res.send("Job Portal Backend is Running!");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`http://localhost: ${PORT}`);
});