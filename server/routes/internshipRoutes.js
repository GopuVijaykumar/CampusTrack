
import express from "express";
import mongoose from "mongoose";
import Internship from "../models/Internship.js";

const router = express.Router();

const sendApiError = (res, error) => {
  if (
    error instanceof mongoose.Error.ValidationError ||
    error instanceof mongoose.Error.CastError
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid request data"
    });
  }

  console.error("Internship API error:", error);
  return res.status(500).json({
    success: false,
    message: "Internal server error"
  });
};

// POST: Add a new internship
router.post("/", async (req, res) => {
  try {
    const internship = await Internship.create(req.body);

    res.status(201).json({
      success: true,
      message: "Internship application added successfully",
      data: internship
    });
  } catch (error) {
    return sendApiError(res, error);
  }
});

// GET: View all internships
router.get("/", async (req, res) => {
  try {
    const internships = await Internship.find().sort({
      createdAt: -1
    });

    res.status(200).json({
      success: true,
      count: internships.length,
      data: internships
    });
  } catch (error) {
    return sendApiError(res, error);
  }
});
// PUT: Update an internship
router.put("/:id", async (req, res) => {
  try {
    const internship = await Internship.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Internship not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Internship updated successfully",
      data: internship
    });
  } catch (error) {
    return sendApiError(res, error);
  }
});
// DELETE: Remove an internship
router.delete("/:id", async (req, res) => {
  try {
    const internship = await Internship.findByIdAndDelete(
      req.params.id
    );

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Internship not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Internship deleted successfully"
    });
  } catch (error) {
    return sendApiError(res, error);
  }
});
export default router;
