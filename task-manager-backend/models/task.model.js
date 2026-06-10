import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        title : {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            trim: true,
        },
        
        status: {
            type: String,
            enum: ["pending", "in-progress", "done"],
            default: "pending",

        },

        dueDate: {
            type: Date,
        },

        reminderSent: {
            type: Boolean,
            default: false,
        },

        project: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Project",
            required: true,
        },

        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,

        }


    },
    {timestamps: true}
);

const Task = mongoose.model("Task",taskSchema);

export default Task;