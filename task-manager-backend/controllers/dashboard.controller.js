import Project from "../models/project.model.js";
import Task from "../models/task.model.js";

export const getDashboardStats = async (req, res) => {

    try {

        const projectsCount = await Project.countDocuments({
            members: req.user._id,
        });

        const pendingTasks = await Task.countDocuments({
            assignedTo: req.user._id,
            status: "pending",
        });

        const inProgressTasks = await Task.countDocuments({
            assignedTo: req.user._id,
            status: "in-progress",
        });

        const doneTasks = await Task.countDocuments({
            assignedTo: req.user._id,
            status: "done",
        });

        res.json({
            projectsCount,
            pendingTasks,
            inProgressTasks,
            doneTasks,
            totalTasks:
                pendingTasks +
                inProgressTasks +
                doneTasks,
        });

    }

    catch (error) {

        res.status(500).json({
        message: error.message,
    });

  }


};