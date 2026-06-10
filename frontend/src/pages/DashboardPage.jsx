import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";

import {
  getDashboardStats,
} from "../api/dashboard.api";

function DashboardPage() {

  const { user } = useAuth();

  const navigate = useNavigate();

  const [stats, setStats] = useState(null);

  useEffect(() => {

    const fetchStats = async () => {

      try {

        const data =
          await getDashboardStats();
          console.log("Dashboard data:", data);

        setStats(data);

      } catch (error) {

        console.log(error);

      }

    };

    fetchStats();

  }, []);

  if (!stats) {

    return (

      <div className="flex items-center justify-center h-64">

        <h1 className="text-2xl font-bold">
          Loading Dashboard...
        </h1>

      </div>

    );

  }

  return (

    <div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-6 text-slate-900 dark:text-slate-100">
          Welcome back,
          {" "}
          {user?.name}
        </h1>

        <p className="text-slate-600 dark:text-slate-400 mt-2">
         Here's an overview of your workspace.
        </p>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Projects */}

        <div
          onClick={() =>
            navigate("/projects")
          }
          className="
            bg-white
            dark:bg-slate-900
            border
            border-slate-200
            dark:border-slate-800
            rounded-xl
            p-6
            hover:shadow-lg
            hover:scale-105
            transition
            cursor-pointer
          "
        >

          <h2 className="text-slate-600 dark:text-slate-400 font-medium">
            Projects
          </h2>

          <p className="text-4xl font-bold mt-2 text-slate-900 dark:text-slate-100">
            {stats.projectsCount}
          </p>

        </div>

        {/* Total Tasks */}

        <div
          onClick={() =>
            navigate("/tasks")
          }
          className="
            bg-white
            dark:bg-slate-900
            border
            border-slate-200
            dark:border-slate-800
            rounded-xl
            p-6
            hover:shadow-lg
            hover:scale-105
            transition
            cursor-pointer
          "
        >

          <h2 className="text-slate-600 dark:text-slate-400 font-medium">
            Total Tasks
          </h2>

          <p className="text-4xl font-bold mt-2 text-slate-900 dark:text-slate-100">
            {stats.totalTasks}
          </p>

        </div>

        {/* Pending */}

        <div
          className="
            bg-white
            dark:bg-slate-900
            border
            border-slate-200
            dark:border-slate-800
            rounded-xl
            p-6
            hover:shadow-lg
            transition
          "
        >

          <h2 className="text-slate-600 dark:text-slate-400 font-medium">
            Pending
          </h2>

          <p className="text-4xl font-bold mt-2 text-slate-900 dark:text-slate-100">
            {stats.pendingTasks}
          </p>

        </div>

        {/* In Progress */}

        <div
          className="
            bg-white
            dark:bg-slate-900
            border
            border-slate-200
            dark:border-slate-800
            rounded-xl
            p-6
            hover:shadow-lg
            transition
          "
        >

          <h2 className="text-slate-600 dark:text-slate-400 font-medium">
            In Progress
          </h2>

          <p className="text-4xl font-bold mt-2 text-slate-900 dark:text-slate-100">
            {stats.inProgressTasks}
          </p>

        </div>

        {/* Done */}

        <div
          className="
            bg-white
            dark:bg-slate-900
            border
            border-slate-200
            dark:border-slate-800
            rounded-xl
            p-6
            hover:shadow-lg
            transition
          "
        >

          <h2 className="text-slate-600 dark:text-slate-400 font-medium">
            Done
          </h2>

          <p className="text-4xl font-bold mt-2 text-slate-900 dark:text-slate-100">
            {stats.doneTasks}
          </p>

        </div>

      </div>

    </div>

  );
}

export default DashboardPage;