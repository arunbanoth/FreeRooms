import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  addFavorite,
  getFavorites,
  removeFavorite,
} from "../controllers/favoriteController.js";

const router = express.Router();

router.use(protect);          // all favorites routes need login

router.post("/", addFavorite);             // body: { propertyId }
router.get("/", getFavorites);
router.delete("/:propertyId", removeFavorite);

export default router;
