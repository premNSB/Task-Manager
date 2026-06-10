import express from "express";

import {
    createProject,
    addMembers,
    getMyProjects,
    getSingleProject,
} from "../controllers/project.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";

import { getProjectActivities } from "../controllers/project.controller.js";

const router = express.Router();

//create prjct

router.post(
    "/",
    protect,
    authorizeRoles("admin"),
    createProject
);

// add members

router.put(
    "/:id/members",
    protect,
    authorizeRoles("admin"),
    addMembers
);

// get my prjct

router.get(
    "/my",
    protect,
    getMyProjects
);

// get single prjct

router.get(
    "/:id",
    protect,
    getSingleProject
);

router.get(
  "/:id/activity",
  protect,
  getProjectActivities
);

export default router;


