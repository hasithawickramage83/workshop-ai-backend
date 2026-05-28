import express from "express";
import { processDamage } from "../controllers/ai.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/process", authMiddleware, processDamage);

export default router;