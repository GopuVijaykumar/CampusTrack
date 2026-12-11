import internshipRoutes from "./routes/internshipRoutes.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/internships", internshipRoutes);
app.get("/", (req, res) => {
  res.send("Welcome to CampusTrack API!");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "CampusTrack backend is running!"
  });
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`CampusTrack server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });
