require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Schema Reference Backend is Running!");
});

// API Routes
app.use("/users", userRoutes);
app.use("/posts", postRoutes);

// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
  });
};

startServer();