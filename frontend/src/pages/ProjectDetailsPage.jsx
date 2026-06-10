import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import socket from "../socket";

import {
  getProjectById,
  addMembers,
  getProjectActivities,
} from "../api/project.api";

import {
  getProjectTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
} from "../api/task.api";

import useAuth from "../hooks/useAuth";

import { getAllUsers } from "../api/user.api";

import { getOnlineUsers } from "../api/user.api";

import { useOnlineUsers } from "../context/OnlineUsersContext";

function ProjectDetailsPage() {

  const { id } = useParams();

  const { user } = useAuth();

  const [project, setProject] = useState(null);

  const [tasks, setTasks] = useState([]);

  const [users, setUsers] = useState([]);

  const [selectedUser, setSelectedUser] = useState("");

  const [taskData, setTaskData] = useState({
    title: "",
    description: "",
    assignedTo: "",
    dueDate: "",
  });

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("");

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [isCreatingTask, setIsCreatingTask] = useState(false);

  const [isAddingMember, setIsAddingMember] = useState(false);

  const [deletingTaskId, setDeletingTaskId] = useState(null);

  const [updatingTaskId, setUpdatingTaskId] = useState(null);

  const [suggestions, setSuggestions] = useState([]);

  const [highlightedTask, setHighlightedTask] = useState(null);

  const onlineUsers = useOnlineUsers();

  const [activities, setActivities] = useState([]);


  useEffect(() => {

    const fetchProject = async () => {

      try {

        const data =
          await getProjectById(id);

        setProject(data);

        const activityData = await getProjectActivities(id);

        setActivities(activityData);


      } catch (error) {

        console.log(error);

      }

    };

    fetchProject();

  }, [id]);

  useEffect(() => {

    const fetchTasks = async () => {

      try {

        const data =
          await getProjectTasks(
            id,
            search,
            statusFilter,
            page
          );

        setTasks(data.tasks);
        setTotalPages(data.totalPages);

      } catch (error) {

        console.log(error);

      }

    };

    fetchTasks();

  }, [id, search, statusFilter, page]);

  useEffect(() => {

    setPage(1);

  }, [search, statusFilter]);

  useEffect(() => {

    const fetchUsers = async () => {

      try {

        const data =
          await getAllUsers();

        setUsers(data);

      } catch (error) {

        console.log(error);

      }

    };

    fetchUsers();

  }, []);

 useEffect(() => {

  socket.on(
    "task-updated",
    (updatedTask) => {

      setTasks((prev) =>
        prev.map((task) =>
          task._id === updatedTask._id
            ? updatedTask
            : task
        )
      );

    }
  );

  return () => {

    socket.off(
      "task-updated"
    );

  };

  }, []);

  useEffect(() => {

    socket.on(
      "task-created",
      (newTask) => {

        setTasks((prev) => [

          ...prev,

          newTask,

        ]);

      }
    );

    return () => {

      socket.off(
        "task-created"
      );

    };

  }, []);

  useEffect(() => {

    socket.on(
      "task-deleted",
      (taskId) => {

        setTasks((prev) =>
          prev.filter(
            (task) =>
              task._id !== taskId
          )
        );

      }
    );

    return () => {

      socket.off(
        "task-deleted"
      );

    };

  }, []);

  useEffect(() => {

    socket.emit(
      "join-project",
      id
    );

  }, [id]);

  useEffect(() => {

    socket.on(
      "activity-created",
      (activity) => {

        setActivities(prev => [
          activity,
          ...prev,
        ]);

      }
    );

    return () => {

      socket.off(
        "activity-created"
      );

    };

  }, []);


  const handleAddMember = async () => {

    try {
      
      setIsAddingMember(true);
      console.log("project =", project);
      console.log("project._id =", project?._id);

      const updatedProject =
        await addMembers(
          project._id,
          [selectedUser]
        );

      setProject(updatedProject);

      setSelectedUser("");

      toast.success( "Member added successfully");

    } catch (error) {

      console.log(error);

      toast.error("Failed to add member");

    } finally {

      setIsAddingMember(false);
    }

  };

  const handleTaskChange = (e) => {

    setTaskData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

  };
  
  const handleTaskSubmit = async (e) => {

    e.preventDefault();

    try {

      setIsCreatingTask(true);

      const newTask =
        await createTask({
          ...taskData,
          project: id,
        });

     

      setTaskData({
        title: "",
        description: "",
        assignedTo: "",
        dueDate: "",
      });

      toast.success(
        "Task created successfully"
      );

    }
      catch (error) {

        toast.error(
          "Failed to create task"
        );

    } finally {

      setIsCreatingTask(false);

    }

  };


  const handleStatusChange = async (
    taskId,
    status
  ) => {
    
    try {

      setUpdatingTaskId(taskId);

      const updatedTask =
        await updateTaskStatus(
          taskId,
          status
        );

      setTasks((prev) =>
        prev.map((task) =>
          task._id === taskId
            ? updatedTask
            : task
        )
      );

      toast.success("Task status updated");

    } catch (error) {

      console.log(error);

      toast.error("Failed to udpate status");

    }
    finally {

      setUpdatingTaskId(null);
    }

  };

  const handleDeleteTask = async (taskId) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this task? "
    );

    if(!confirmed) {
      return;
    }

    try {
      
      setDeletingTaskId(taskId);

      await deleteTask(taskId);

      setTasks((prev) =>
        prev.filter(
          (task) =>
            task._id !== taskId
        )
      );

      toast.success("Task deleted");

    } 
    catch (error) {

      console.log(error);

      toast.error("Failed to delete task");

    }
    finally {

      setDeletingTaskId(null);

    }

  };

  const getStatusClass = (status) => {

    switch (status) {

      case "pending":
        return "bg-yellow-100 text-yellow-800";

      case "in-progress":
        return "bg-blue-100 text-blue-800";

      case "done":
        return "bg-green-100 text-green-800";

      default:
        return "bg-gray-100 text-gray-800";

    }

  };

  const handleSearchChange = (e) => {
    
    const value = e.target.value;

    setSearch(value);

    if (!value.trim()) {
    setHighlightedTask(null);
    setSuggestions([]);
    return;
  }

    const filtered = tasks.filter((task) =>
      task.title
        .toLowerCase()
        .includes(value.toLowerCase())
    );

    setSuggestions(filtered);
  

  };

  const activityIcons = {TASK_CREATED: "🟢",TASK_DELETED: "🗑️",};

  if (!project) {
    return (
      <h1 className="text-2xl font-bold">
        Loading...
      </h1>
    );
  }

  

  return (

    <div className="max-w-5xl mx-auto">

      <h1 className="text-3xl font-bold mb-4 text-slate-900 dark:text-slate-100">
        {project.name}
      </h1>

      <p className="mb-6 text-slate-600 dark:text-slate-400">
        {project.description}
      </p>

      {/* Created By */}

      <div
        className="
          bg-white
          dark:bg-slate-900
          border
          border-slate-200
          dark:border-slate-800
          rounded-xl
          p-6
          mb-6
        "
      >

        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3">
          Created By
        </h2>

        <p className="text-slate-600 dark:text-slate-400">
          {project.createdBy.name}
          {" "}
          ({project.createdBy.email})
        </p>

      </div>

      {/* Add Member */}

      {user?.role === "admin" && (

        <div
          className="
            bg-white
            dark:bg-slate-900
            border
            border-slate-200
            dark:border-slate-800
            rounded-xl
            p-6
            mb-6
          "
        >

          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
            Add Member
          </h2>

          <div className="flex gap-3 flex-wrap">

            <select
              value={selectedUser}
              onChange={(e) =>
                setSelectedUser(
                  e.target.value
                )
              }
              className="
                border
                border-slate-300
                dark:border-slate-700
                bg-white
                dark:bg-slate-800
                text-slate-900
                dark:text-slate-100
                p-2
                rounded
              "
            >

              <option value="">
                Select User
              </option>

              {users.map((user) => (

                <option
                  key={user._id}
                  value={user._id}
                >
                  {user.name}
                </option>

              ))}

            </select>

            <button
              onClick={handleAddMember}
              disabled={isAddingMember}
              className="
                bg-black
                text-white
                px-4
                py-2
                rounded
                disabled:opacity-50
              "
            >
              {isAddingMember
                ? "Adding..."
                : "Add Member"}
            </button>

          </div>

        </div>

      )}

      {/* Members */}

      <div className="mb-8">

        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3">
          Members
        </h2>

        {project.members.map((member) => (

          <div
            key={member._id}
            className="
              bg-white
              dark:bg-slate-900
              border
              border-slate-200
              dark:border-slate-800
              rounded-xl
              p-4
              mb-3
            "
          >

            <p className="text-slate-900 dark:text-slate-100">
              <span>

                {
                  onlineUsers.includes(
                    member._id
                  )
                    ? "🟢"
                    : "🔴"
                }

                {" "}

                {member.name}

              </span>
            </p>

            <p className="text-slate-600 dark:text-slate-400">
              {member.email}
            </p>

          </div>

        ))}

      </div>

      {/* Search & Filter */}

      <div
        className="
          bg-white
          dark:bg-slate-900
          border
          border-slate-200
          dark:border-slate-800
          rounded-xl
          p-6
          mb-6
        "
      >

        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3">
          Search & Filter
        </h2>

        <div className="flex gap-3 flex-wrap">

          <input
            type="text"
            value={search}
            onChange={handleSearchChange}
            placeholder="Search tasks..."
            className="
              border
              border-slate-300
              dark:border-slate-700
              bg-white
              dark:bg-slate-800
              text-slate-900
              dark:text-slate-100
              p-2
              rounded
            "
          />

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(
                e.target.value
              )
            }
            className="
              border
              border-slate-300
              dark:border-slate-700
              bg-white
              dark:bg-slate-800
              text-slate-900
              dark:text-slate-100
              p-2
              rounded
            "
          >

            <option value="">
              All Statuses
            </option>

            <option value="pending">
              Pending
            </option>

            <option value="in-progress">
              In Progress
            </option>

            <option value="done">
              Done
            </option>

          </select>

        </div>

        {search && suggestions.length > 0 && (

          <div
            className="
              mt-3
              bg-white
              dark:bg-slate-900
              border
              border-slate-200
              dark:border-slate-800
              rounded-xl
              overflow-hidden
            "
          >

            {suggestions.map((task) => (

              <div
                key={task._id}
                onClick={() => {

                  setSearch(task.title);
                  setSuggestions([]);
                  setHighlightedTask(task._id);

                  setTimeout(() => {
                    setHighlightedTask(null);
                  }, 3000);

                  document
                    .getElementById(`task-${task._id}`)
                    ?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    });

                }}
                className="
                  p-3
                  cursor-pointer
                  text-slate-700
                  dark:text-slate-200
                  hover:bg-slate-100
                  dark:hover:bg-slate-800
                "
              >
                {task.title}
              </div>

            ))}

          </div>

        )}

      </div>

          {/* Create Task */}
        
      <div
        className={`
          grid
          gap-6
          mb-8
          ${
            user?.role === "admin"
              ? "grid-cols-1 lg:grid-cols-3"
              : "grid-cols-1"
          }
        `}
      >

        {user?.role === "admin" && (

          <div className="lg:col-span-2">

            <form
              onSubmit={handleTaskSubmit}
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

              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
                Create Task
              </h2>

              <input
                type="text"
                name="title"
                placeholder="Task Title"
                value={taskData.title}
                onChange={handleTaskChange}
                className="
                  w-full
                  border
                  border-slate-300
                  dark:border-slate-700
                  bg-white
                  dark:bg-slate-800
                  text-slate-900
                  dark:text-slate-100
                  p-2
                  mb-3
                  rounded
                "
              />

              <textarea
                name="description"
                placeholder="Task Description"
                value={taskData.description}
                onChange={handleTaskChange}
                className="
                  w-full
                  border
                  border-slate-300
                  dark:border-slate-700
                  bg-white
                  dark:bg-slate-800
                  text-slate-900
                  dark:text-slate-100
                  p-2
                  mb-3
                  rounded
                "
              />

              <select
                name="assignedTo"
                value={taskData.assignedTo}
                onChange={handleTaskChange}
                className="
                  w-full
                  border
                  border-slate-300
                  dark:border-slate-700
                  bg-white
                  dark:bg-slate-800
                  text-slate-900
                  dark:text-slate-100
                  p-2
                  mb-3
                  rounded
                "
              >

                <option value="">
                  Select Member
                </option>

                {project.members.map((member) => (

                  <option
                    key={member._id}
                    value={member._id}
                  >
                    {member.name}
                  </option>

                ))}

              </select>

              <label
                className="
                  block
                  text-slate-900
                  dark:text-slate-100
                  mb-2
                  font-medium
                "
              >
                Due Date
              </label>

              <input
                type="datetime-local"
                name="dueDate"
                value={taskData.dueDate}
                onChange={handleTaskChange}
                className="
                  w-full
                  border
                  border-slate-300
                  dark:border-slate-700
                  bg-white
                  dark:bg-slate-800
                  text-slate-900
                  dark:text-slate-100
                  p-2
                  mb-3
                  rounded
                "
              />

              <button
                type="submit"
                disabled={isCreatingTask}
                className="
                  bg-black
                  text-white
                  px-4
                  py-2
                  rounded
                  disabled:opacity-50
                "
              >
                {isCreatingTask
                  ? "Creating..."
                  : "Create Task"}
              </button>

            </form>

          </div>

        )}

        <div
          className="
            bg-white
            dark:bg-slate-900
            border
            border-slate-200
            dark:border-slate-800
            rounded-xl
            p-6
            max-h-[450px]
            overflow-y-auto
          "
        >

          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
            Recent Activity
          </h2>

          {activities.length === 0 ? (

            <div
              className="
                bg-slate-50
                dark:bg-slate-800
                rounded-lg
                p-4
                text-center
              "
            >

              <p className="text-slate-600 dark:text-slate-400">
                No recent activity.
              </p>

            </div>

          ) : (

            <div className="space-y-3">

              {activities.map((activity) => (

                <div
                  key={activity._id}
                  className="
                    bg-slate-50
                    dark:bg-slate-800
                    border
                    border-slate-200
                    dark:border-slate-700
                    rounded-lg
                    p-4
                    transition
                    hover:-translate-y-1
                    hover:shadow-md
                  "
                >

                  <p className="text-slate-900 dark:text-slate-100 leading-relaxed">

                    <span className="text-lg">
                      {activityIcons[activity.type]}
                    </span>

                    <span className="font-semibold">
                      {activity.user.name}
                    </span>

                    {" "}

                    <span className="text-slate-600 dark:text-slate-400">
                      {activity.message}
                    </span>

                  </p>

                  <p className="text-xs text-slate-500 mt-2">
                    {new Date(activity.createdAt).toLocaleString()}
                  </p>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

      {/* Tasks */}

      <div>

        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3">
          Tasks
        </h2>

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
              text-center
            "
          >

            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              No Tasks Found
            </h2>

            <p className="text-slate-600 dark:text-slate-400 mt-2">
              Create a task to get started.
            </p>

          </div>

        ) : (

          tasks.map((task) => (

            <div
              id={`task-${task._id}`}
              key={task._id}
              className={`
                border
                border-slate-200
                dark:border-slate-800
                rounded-xl
                p-5
                mb-4
                transition
                hover:-translate-y-1
                hover:shadow-lg
                ${
                  highlightedTask === task._id
                    ? "bg-yellow-100 dark:bg-yellow-500/20"
                    : "bg-white dark:bg-slate-900"
                }
              `}
            >

              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {task.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-400 mt-2">
                {task.description}
              </p>

              <div className="mt-3">

                <span
                  className={`
                    inline-block
                    px-3
                    py-1
                    rounded-full
                    text-sm
                    font-medium
                    ${getStatusClass(task.status)}
                  `}
                >
                  {
                    task.status
                      .replace("-", " ")
                      .replace(
                        /\b\w/g,
                        (char) => char.toUpperCase()
                      )
                  }
                </span>

              </div>

              <div className="mt-4">

                <label className="text-slate-600 dark:text-slate-400">
                  Status:
                </label>

                <select
                  value={task.status}
                  onChange={(e) =>
                    handleStatusChange(
                      task._id,
                      e.target.value
                    )
                  }
                  disabled={
                    updatingTaskId === task._id
                  }
                  className="
                    border
                    border-slate-300
                    dark:border-slate-700
                    bg-white
                    dark:bg-slate-800
                    text-slate-900
                    dark:text-slate-100
                    rounded
                    ml-2
                    p-1
                  "
                >

                  <option value="pending">
                    Pending
                  </option>

                  <option value="in-progress">
                    In Progress
                  </option>

                  <option value="done">
                    Done
                  </option>

                </select>

              </div>

              {user?.role === "admin" && (

                <button
                  onClick={() =>
                    handleDeleteTask(task._id)
                  }
                  disabled={
                    deletingTaskId === task._id
                  }
                  className="
                    bg-red-500
                    text-white
                    px-3
                    py-1
                    rounded
                    mt-4
                    disabled:opacity-50
                  "
                >
                  {deletingTaskId === task._id
                    ? "Deleting..."
                    : "Delete Task"}
                </button>

              )}

            </div>

          ))

        )}

        <div className="flex gap-4 items-center mt-6">

          <button
            disabled={page === 1}
            onClick={() =>
              setPage((prev) =>
                prev - 1
              )
            }
            className="
              bg-black
              text-white
              px-3
              py-1
              rounded
              disabled:opacity-50
            "
          >
            Previous
          </button>

          <span className="text-slate-600 dark:text-slate-400">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={
              page === totalPages
            }
            onClick={() =>
              setPage((prev) =>
                prev + 1
              )
            }
            className="
              bg-black
              text-white
              px-3
              py-1
              rounded
              disabled:opacity-50
            "
          >
            Next
          </button>

        </div>

      </div>

      
    </div>
  );
}
export default ProjectDetailsPage;