import express from "express";

import { getAllUsers }
from "../controllers/user.controller.js";

import { protect }
from "../middleware/auth.middleware.js";

import { authorizeRoles }
from "../middleware/role.middleware.js";

import { getOnlineUsers } from "../controllers/user.controller.js";

const router = express.Router();

router.get(
  "/",
  protect,
  authorizeRoles("admin"),
  getAllUsers
);

router.get(
  "/online",
  protect,
  getOnlineUsers
);

export default router;