import { useEffect, useState } from "react";

import toast from "react-hot-toast";

import {
  getMyTasks,
} from "../api/task.api";

function TasksPage() {

  const [tasks, setTasks] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const fetchTasks = async () => {

      try {

        const data =
          await getMyTasks();

        setTasks(data);

      } catch (error) {

        toast.error(
          "Failed to load tasks"
        );

      } finally {

        setLoading(false);

      }

    };

    fetchTasks();

  }, []);

  if (loading) {

    return (

      <div className="flex justify-center">

        <h1 className="text-2xl font-bold">
          Loading Tasks...
        </h1>

      </div>

    );

  }

  return (

    <div>

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100">
          My Tasks
        </h1>

        <p className="text-slate-600 dark:text-slate-400 mt-2">
          All tasks assigned to you.
        </p>

      </div>

      {tasks.length === 0 ? (

        <div
          className="
            bg-white
            dark:bg-slate-900
            border
            border-slate-200
            dark:border-slate-800
            rounded-xl
            p-6
          "
        >

          No tasks assigned.

        </div>

      ) : (

        <div className="space-y-4">

          {tasks.map((task) => (

            <div
              key={task._id}
              className="
                bg-white
                dark:bg-slate-900
                border
                border-slate-200
                dark:border-slate-800
                rounded-xl
                p-5
                transition
                hover:-translate-y-1
                hover:shadow-lg
              "
            >

              <h2
                className="
                  text-xl
                  font-semibold
                  text-slate-900 dark:text-slate-100
                "
              >
                {task.title}
              </h2>

              <p
                className="
                  text-slate-900 dark:text-slate-100
                  mt-2
                "
              >
                {task.description}
              </p>

              <div
                className="
                  mt-4
                  flex
                  gap-6
                  text-sm
                  text-slate-600 dark:text-slate-400
                "
              >

                <span>
                  Project:
                  {" "}
                  {task.project?.name}
                </span>

                <span>
                  Status:
                  {" "}
                  {task.status}
                </span>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  );
}

export default TasksPage;