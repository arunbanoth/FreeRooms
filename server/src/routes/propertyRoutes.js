import express from "express";
import { createProperty, getAllProperties, getPropertyById, getMyProperties, updateProperty, deleteProperty } from "../controllers/propertyController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createProperty);
router.get("/", getAllProperties);
router.get("/me", protect, getMyProperties);
router.get("/:id", getPropertyById);
router.put("/:id", protect, updateProperty);
router.delete("/:id", protect, deleteProperty);


export default router;
