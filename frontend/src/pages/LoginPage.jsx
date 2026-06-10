import { useState } from "react";
import { loginUser } from "../api/auth.api";
import useAuth from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

import socket from "../socket";

function LoginPage() {
    
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [isLoggingIn, setIsLoggingIn] = useState(false);

    const { setUser } = useAuth();

    const navigate = useNavigate();


    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setIsLoggingIn(true);

            const data =
            await loginUser(formData);

            localStorage.setItem(
            "user",
            JSON.stringify(data)
            );

            setUser(data);

           
            toast.success(
            "Login successful"
            );

            navigate("/dashboard");

        }

        catch(error) {

            toast.error(
            "Login failed"
            );

        }

        finally {

            setIsLoggingIn(false);

        }

    };


    return (

        <div className ="min-h-screen flex items-center justify-center">

            <form       
                className="w-full max-w-md p-6 border rounded"
                onSubmit={handleSubmit}
            >
                <h1 className="text-2xl font-bold mb-6">
                    Login
                </h1>
    

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border p-2 mb-4"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full border p-2 mb-4"
                />

                <button
                    type="submit"
                    disabled={isLoggingIn}
                    className="w-full border p-2"
                >
                    {isLoggingIn
                        ? "Logging In..."
                        : "Login"}
                </button>

                <p className="text-center mt-4">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="text-blue-600 hover:underline"
                    >
                        Register
                    </Link>
                </p>


                
            </form>

        </div>
    )
}

export default LoginPage;