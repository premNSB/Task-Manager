import express from "express";

import{ 
    createTask,
    getProjectTasks,
    updateTaskStatus,
    deleteTask,
    getMyTasks
} from "../controllers/task.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import{ checkProjectAccess } from "../middleware/project.middleware.js";

const router = express.Router();

// create task

router.post(
    "/",
    protect,
    authorizeRoles("admin"),
    createTask
);


router.get(
    "/my",
    protect,
    getMyTasks
);

// get project tasks


router.get(
    "/project/:id",
    protect,
    checkProjectAccess,
    getProjectTasks
);

// updt task status 

router.put(
    "/:id/status",
    protect,
    updateTaskStatus
);

// dlt tasks

router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteTask
);

export default router;