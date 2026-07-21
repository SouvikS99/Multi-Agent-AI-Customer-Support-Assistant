import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { login } from "../services/authService";
import useAuth from "../hooks/useAuth";

function Login() {

    const navigate = useNavigate();

    const { loginUser } = useAuth();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const res = await login({
                email,
                password,
            });

            loginUser(res.data.token);

            navigate("/chat");

        } catch (err) {

            alert(
                err.response?.data?.message || "Login Failed"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="h-screen flex justify-center items-center bg-gray-100">

            <div className="bg-white shadow-lg rounded-lg p-8 w-96">

                <h1 className="text-3xl font-bold mb-6">

                    Login

                </h1>

                <form onSubmit={handleLogin}>

                    <input

                        type="email"

                        placeholder="Email"

                        className="border p-3 w-full mb-4 rounded"

                        value={email}

                        onChange={(e)=>setEmail(e.target.value)}

                    />

                    <input

                        type="password"

                        placeholder="Password"

                        className="border p-3 w-full mb-4 rounded"

                        value={password}

                        onChange={(e)=>setPassword(e.target.value)}

                    />

                    <button

                        className="bg-blue-600 text-white w-full p-3 rounded"

                        disabled={loading}

                    >

                        {

                            loading

                            ?

                            "Logging in..."

                            :

                            "Login"

                        }

                    </button>

                </form>

                <p className="mt-5">

                    Don't have an account?

                    <Link

                        to="/register"

                        className="text-blue-600 ml-2"

                    >

                        Register

                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Login;