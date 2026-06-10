import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";

import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";


import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import ProjectsPage from "./pages/ProjectsPage";
import TasksPage from "./pages/TasksPage";
import ProjectDetailsPage from "./pages/ProjectDetailsPage";

import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";

import DashboardLayout from "./layouts/DashboardLayout";

import { useEffect } from "react";
import socket from "./socket";

import { useState } from "react";
import OnlineUsersContext from "./context/OnlineUsersContext";

function App() {

  const [onlineUsers, setOnlineUsers] = useState([]);

  const [reminder, setReminder] = useState(null);

  const { user } = useContext(AuthContext);

  useEffect(() => {

    socket.on(
      "online-users-updated",
      (users) => {

        setOnlineUsers(users);

      }
    );

    socket.on(
      "task-assigned",
      (task) => {

        toast.success(
          `New task assigned: ${task.title}`
        );

      }
    );

    socket.on(
      "task-reminder",
      (task) => {

        setReminder(task);

      }
    );

    return () => {

      socket.off("online-users-updated");
      socket.off("task-assigned");
      socket.off("task-reminder");

    };

  }, []);
  

  useEffect(() => {

    if (!user) return;

    socket.emit(
      "join-user",
      user._id
    );

  }, [user]);


  useEffect(() => {

    const handleConnect = () => {

      if (user) {

        socket.emit(
          "join-user",
          user._id
        );

      }

    };

    socket.on(
      "connect",
      handleConnect
    );

    return () => {

      socket.off(
        "connect",
        handleConnect
      );

    };

  }, [user]);
    
  return (
    <>

      <OnlineUsersContext.Provider value={onlineUsers}>


        <Toaster position="top-right" />


        <Routes>

          {/* Public Routes */}
          <Route
            path="/"
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />

          <Route
            path="/register"
            element={
              <PublicRoute>
                <RegisterPage />
              </PublicRoute>
            }
          />

          {/* Protected Routes */}
          <Route
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route
              path="/dashboard"
              element={<DashboardPage />}
            />

            <Route
              path="/projects"
              element={<ProjectsPage />}
            />

            <Route
              path="/projects/:id"
              element={<ProjectDetailsPage />}
            />

            <Route
              path="/tasks"
              element={<TasksPage />}
            />
          </Route>

        </Routes>

        {reminder && (

          <div
            className="
              fixed
              inset-0
              bg-black/50
              backdrop-blur-sm
              flex
              items-center
              justify-center
              z-50
              p-4
            "
          >

            <div
              className="
                bg-white
                dark:bg-slate-900
                border
                border-slate-200
                dark:border-slate-800
                rounded-xl
                shadow-2xl
                w-full
                max-w-md
                p-6
              "
            >

              <div className="flex items-center gap-3 mb-5">

                <div
                  className="
                    w-12
                    h-12
                    rounded-full
                    bg-yellow-100
                    dark:bg-yellow-500/20
                    flex
                    items-center
                    justify-center
                    text-2xl
                  "
                >
                  ⏰
                </div>

                <div>

                  <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    Task Reminder
                  </h2>

                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    You have an upcoming task.
                  </p>

                </div>

              </div>

              <div
                className="
                  bg-slate-50
                  dark:bg-slate-800
                  border
                  border-slate-200
                  dark:border-slate-700
                  rounded-lg
                  p-4
                  mb-5
                "
              >

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Task
                </p>

                <p className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
                  {reminder.title}
                </p>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Due
                </p>

                <p className="font-medium text-slate-900 dark:text-slate-100">
                  {new Date(reminder.dueDate).toLocaleString()}
                </p>

              </div>

              <div
                className="
                  bg-yellow-50
                  dark:bg-yellow-500/10
                  border
                  border-yellow-200
                  dark:border-yellow-500/30
                  rounded-lg
                  p-3
                  mb-5
                "
              >

                <p className="text-yellow-800 dark:text-yellow-300">
                  ⚠️ This task is due soon. Make sure you complete it before the deadline.
                </p>

              </div>

              <div className="flex justify-end">

                <button
                  onClick={() => setReminder(null)}
                  className="
                    bg-black
                    dark:bg-slate-100
                    text-white
                    dark:text-slate-900
                    px-5
                    py-2
                    rounded-lg
                    transition
                    hover:opacity-90
                  "
                >
                  Dismiss
                </button>

              </div>

            </div>

          </div>

        )}

      

       
      
        </OnlineUsersContext.Provider>

      </>
    );

  


}

export default App;