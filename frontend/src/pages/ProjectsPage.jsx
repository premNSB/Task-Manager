import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import useAuth from "../hooks/useAuth";

import { 
    getMyProjects,
    createProject,
} from "../api/project.api"; 

function ProjectsPage() {

    const { user } = useAuth();

    const [projects, setProjects] = useState([]);
    
    const [formData, setFormData] = useState({
        name: "",
        description: "",
    });

    const [isCreatingProject, setIsCreatingProject] = useState(false);

    useEffect (() => {
        const fetchProjects = async() => {
            
            try {

                const data = await getMyProjects();
                setProjects(data);
            }

            catch (error) {

                console.log(error);
            }
        };

        fetchProjects();
    }, [])

    const handleChange = (e) => {

        setFormData ((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setIsCreatingProject(true);

            const project =
            await createProject(formData);

            setProjects((prev) => [
            ...prev,
            project,
            ]);

            setFormData({
            name: "",
            description: "",
            });

            toast.success(
            "Project created"
            );

        }

        catch(error) {

            toast.error(
            "Failed to create project"
            );

        }

        finally {

            setIsCreatingProject(false);

        }

    };


    return (
        <div>

        <h1 className="text-3xl font-bold mb-6 text-slate-900 dark:text-slate-100">
            Projects
        </h1>

        {user?.role === "admin" && (
            <form
                onSubmit={handleSubmit}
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

                <input
                type="text"
                name="name"
                placeholder="Project Name"
                value={formData.name}
                onChange={handleChange}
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
                placeholder="Project Description"
                value={formData.description}
                onChange={handleChange}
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
                    disabled={isCreatingProject}
                    className="
                            bg-black
                            text-white
                            px-4
                            py-2
                            rounded
                            disabled:opacity-50
                        "
                >
                    {isCreatingProject
                        ? "Creating..."
                        : "Create Project"}
                </button>


            </form>
        )}

            <div>

                {projects.length === 0 ? (

                    <div
                    className="
                        bg-white
                        shadow
                        rounded-xl
                        p-6
                        text-center
                    "
                    >

                    <h2 className="text-xl font-semibold">
                        No Projects Yet
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Create your first project to get started.
                    </p>

                    </div>

                ) : (
                    projects.map((project) => (

                        <Link
                            key={project._id}
                            to={`/projects/${project._id}`}
                            className="block"
                        >
                            <div className="
                                bg-white
                                dark:bg-slate-900
                                border
                                border-slate-200
                                dark:border-slate-800
                                rounded-xl
                                p-4
                                mb-4
                                transition
                                hover:-translate-y-1
                                hover:shadow-lg
                                "
                            >

                            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                                {project.name}
                            </h2>
                            
                            <p className="text-slate-600 dark:text-slate-400">
                                {project.description}
                            </p>

                            </div>
                        </Link>

                        ))

                )}

                </div>

        </div>
    );
}

export default ProjectsPage;


