import cron from "node-cron";
import Task from "../models/task.model.js";
import {  getIO,} from "../socket/socket.js";

export const startTaskReminderJob = () => {

    cron.schedule(
      "* * * * *",
      async () => {

        const now = new Date();

        const oneHourLater =
        new Date(
            now.getTime() +
            60 * 60 * 1000
        );

        const tasks =
        await Task.find({

            dueDate: {
            $gte: now,
            $lte: oneHourLater,
            },

            reminderSent: false,

            status: {
            $ne: "done",
            },

        });

        for (const task of tasks) {


            const io = getIO();

            
            io.to(`user:${task.assignedTo}`)
                .emit(
                    "task-reminder",
                    {
                    title: task.title,
                    dueDate: task.dueDate,
                    }
                );

            task.reminderSent = true;

            await task.save();
        }

        console.log(
        "Tasks needing reminder:",
        tasks.length
        );

      }
    );

};