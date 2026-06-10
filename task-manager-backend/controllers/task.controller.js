import Task from "../models/task.model.js";
import {
  getIO,
} from "../socket/socket.js";

import Activity from "../models/activity.model.js";



// create task

export const createTask = async(req,res) => {
    try {
        const { title, description, project, assignedTo, dueDate } = req.body;

        const task = await Task.create({
            title,
            description,
            project,
            assignedTo,
            dueDate,
            createdBy: req.user._id
        });

        const populatedTask = await Task.findById(task._id)
            .populate("assignedTo","name email")
            .populate( "createdBy","name");

        const activity = await Activity.create({
            project,
            user: req.user._id,
            type: "TASK_CREATED",
            message: `created task "${title}"`,
        });

        const populatedActivity = await Activity.findById(activity._id)
        .populate("user","name");

        
        const io = getIO();

        io.to(`project:${project}`)
        .emit("activity-created",populatedActivity);


        io.to(`project:${populatedTask.project}`)
        .emit("task-created",populatedTask);

        io.to(`user:${assignedTo}`)
        .emit(
        "task-assigned",
        {
            title: populatedTask.title,
            project: populatedTask.project,
        }
        );

        res.status(200).json(populatedTask);
    }
    
    catch(error) {
        res.status(500).json({message : error.message,});
    }

};

// GET PROJECT TASKS

export const getProjectTasks = async(req,res) => {
    
    try {

        const page = Number(req.query.page) || 1;

        const limit = Number(req.query.limit) || 5;

        const skip = (page - 1) * limit;

        
        const filter = { 
            project: req.params.id,
        };

        if(req.query.status) {
            filter.status = req.query.status;
        }


        if(req.query.search) {
            filter.title = {
                $regex: req.query.search,
                $options: "i",
            };
        }

        const tasks = await Task.find(filter)
        .populate("assignedTo","name email")
        .populate("createdBy","name")
        .skip(skip)
        .limit(limit);

        const totalTasks = await Task.countDocuments(filter);

        res.json({
            currentPage: page,
            totalPages: Math.ceil(totalTasks / limit),
            totalTasks,
            tasks,
        });
    }

    catch(error) {
        res.status(500).json({
            message: error.message,
        });
    }
};


export const getMyTasks = async (req, res) => {

    try {

        const tasks = await Task.find({
            assignedTo: req.user._id,
        })
        .populate(
            "project",
            "name"
        )
        .populate(
            "createdBy",
            "name"
        );

        res.json(tasks);
    }

    catch (error) {
        res.status(500).json({
            message: error.message,
        });

    }
};
// UPDATE TASK STATUS


export const updateTaskStatus = async(req,res) => {
    
    try {
        const { status } = req.body;

        const task = await Task.findById(req.params.id)
        .populate("assignedTo","name email")
        .populate("createdBy","name");

        if(!task) {
            return res.status(400).json({
                message: "Task not found",
            });
        }

        if(task.assignedTo.toString() !== req.user._id.toString() && req.user.role !== "admin") {
            return res.status(403).json({
                message: "not authorized",
            });
        }

        task.status = status;
        await task.save();

        const io = getIO();

        io.to( `project:${task.project}`)
        .emit("task-updated",task);

        
        res.json(task);

    }

    catch(error) {
        res.status(500).json({
            message: error.message,
        });
    }

};

// DELETE TASK

export const deleteTask = async(req,res) => {

    try {

        const task = await Task.findById(req.params.id);

        if(!task) {
            return res.status(400).json({
                message: "Task not found",
            });
        }


        const activity = await Activity.create({

            project: task.project,

            user: req.user._id,

            type: "TASK_DELETED",

            message: `deleted task "${task.title}"`,

        });

        const populatedActivity = await Activity.findById(activity._id)
        .populate(  "user","name");
    


        const io = getIO();

        io.to(`project:${task.project}`)
        .emit("task-deleted",task._id);

        io.to(`project:${task.project}`)
        .emit("activity-created", populatedActivity);

        
        await task.deleteOne();


        res.json({
            message: "task deleted",
        });
    }

    catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
    
};
