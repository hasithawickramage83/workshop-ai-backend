import express from "express";
import {
  createPart,
  updateStock,
  getInventory
} from "../controllers/admin.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
const router = express.Router();
router.post(
  "/part",
  authMiddleware,
  authorizeRoles("ADMIN"),
  createPart
);

router.post(
  "/stock",
  authMiddleware,
  authorizeRoles("ADMIN"),
  updateStock
);

router.get(
  "/inventory",
  authMiddleware,
  authorizeRoles("ADMIN"),
  getInventory
);

export default router;