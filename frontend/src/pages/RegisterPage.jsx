import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

import { registerUser } from "../api/auth.api";
import useAuth from "../hooks/useAuth";
import toast from "react-hot-toast";

function RegisterPage() {

    const navigate = useNavigate();

    const { setUser } = useAuth();

    const [isRegistering, setIsRegistering] = useState(false);

    const [formData ,setFormData ] = useState({
        name: "",
        email: "",
        password: "",
    });
  
    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            setIsRegistering(true);

            const data = await registerUser(formData);

            localStorage.setItem(
                "user",
                JSON.stringify(data)
            );

            setUser(data);

            toast.success("Account created");

            navigate("/dashboard");
  
        }
        
        catch (error) {
            console.log(error.response?.data);

            toast.error("Registration failed");    
        }

        finally {
            setIsRegistering(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form
            onSubmit={handleSubmit}
            className="
                w-full
                max-w-md
                bg-white
                shadow-lg
                rounded-xl
                p-8
            "
            >
            <h1 className="text-3xl font-bold mb-6">
                Register
            </h1>

            <input
                type="text"
                name="name"
                placeholder="Enter name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border p-3 mb-4 rounded"
            />

            <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border p-3 mb-4 rounded"
            />

            <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border p-3 mb-6 rounded"
            />

            <button
                type="submit"
                disabled={isRegistering}
                className="
                w-full
                bg-black
                text-white
                p-3
                rounded
                disabled:opacity-50
                "
            >
                {isRegistering
                ? "Creating Account..."
                : "Register"}
            </button>

            <p className="text-center mt-4">
                Already have an account?{" "}
                <Link
                    to="/"
                    className="text-blue-600 hover:underline"
                >
                    Login
                </Link>
            </p>

            </form>
        </div>
    );
}
    

export default RegisterPage;