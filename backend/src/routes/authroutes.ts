import express from "express";
import { registerUser, loginUser, getMe } from "../controllers/authcontroller";
import { protect } from "../middleware/authmiddleware";


const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);

export default router;