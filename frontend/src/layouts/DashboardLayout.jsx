import { NavLink, Outlet, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import useTheme from "../hooks/useTheme";

function DashboardLayout() {

    const { logout } = useAuth();

    const { theme, toggleTheme } = useTheme();

    console.log("theme =", theme);

    const navigate = useNavigate();

    const handleLogout = () => {

        logout();

        navigate("/");
    };

    return (

        <div
            className="
                min-h-screen
                flex
                bg-slate-100
                dark:bg-slate-950
            "
        >

            {/* Sidebar */}

            <aside
                className="
                    w-64
                    bg-white
                    border-r
                    p-4
                    flex
                    flex-col
                    dark:bg-slate-900
                    dark:border-slate-800
                "
            >

                <div className="flex items-center justify-between mb-8">

                    <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                        Task Manager
                    </h1>

                    <button
                        onClick={() => {
                            console.log("btn clicked");
                            toggleTheme();
                        }}
                        className="
                            border
                            rounded-lg
                            p-2
                            hover:bg-gray-100
                            dark:hover:bg-slate-800
                        "
                    >
                        {theme === "light" ? "🌙" : "☀️"}
                    </button>

                </div>

                <nav className="flex flex-col gap-2 mt-6">

                    <NavLink
                        to="/dashboard"
                        className={({ isActive }) =>
                            `
                            p-3
                            rounded-xl
                            transition-all
                            duration-200
                            font-medium
                            ${
                                isActive
                                ? "bg-slate-700 text-white shadow"
                                : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                            }
                            `
                        }
                        >
                        Dashboard
                    </NavLink>
                    <NavLink
                        to="/projects"
                        className={({ isActive }) =>
                            `
                            p-3
                            rounded-xl
                            transition-all
                            duration-200
                            font-medium
                            ${
                                isActive
                                ? "bg-slate-700 text-white shadow"
                                : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                            }
                            `
                        }
                        >
                        Projects
                    </NavLink>

                    <NavLink
                        to="/tasks"
                        className={({ isActive }) =>
                            `
                            p-3
                            rounded-xl
                            transition-all
                            duration-200
                            font-medium
                            ${
                                isActive
                                ? "bg-slate-700 text-white shadow"
                                : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                            }
                            `
                        }
                        >
                        Tasks
                    </NavLink>

                </nav>

                <button
                    onClick={handleLogout}
                    className="
                        mt-auto
                        bg-red-500
                        text-white
                        rounded-lg
                        p-3
                    "
                >
                    Logout
                </button>

            </aside>

            {/* Main Content */}

            <main
                className="
                    flex-1
                    p-8
                    bg-gray-50
                    dark:bg-gray-900
                "
            >
                <Outlet />
            </main>

        </div>
    );
}

export default DashboardLayout;