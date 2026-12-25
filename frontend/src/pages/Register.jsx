import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { register } from "../services/authService";

import useAuth from "../hooks/useAuth";

function Register() {

    const navigate = useNavigate();

    const { loginUser } = useAuth();

    const [name,setName]=useState("");

    const [email,setEmail]=useState("");

    const [password,setPassword]=useState("");

    const [loading,setLoading]=useState(false);

    const handleRegister=async(e)=>{

        e.preventDefault();

        try{

            setLoading(true);

            const res=await register({

                name,

                email,

                password

            });

            loginUser(res.data.token);

            navigate("/chat");

        }

        catch(err){

            alert(

                err.response?.data?.message ||

                "Registration Failed"

            );

        }

        finally{

            setLoading(false);

        }

    }

    return(

        <div className="h-screen flex justify-center items-center bg-gray-100">

            <div className="bg-white p-8 rounded shadow-lg w-96">

                <h1 className="text-3xl font-bold mb-6">

                    Register

                </h1>

                <form onSubmit={handleRegister}>

                    <input

                        className="border p-3 w-full mb-4 rounded"

                        placeholder="Name"

                        value={name}

                        onChange={(e)=>setName(e.target.value)}

                    />

                    <input

                        className="border p-3 w-full mb-4 rounded"

                        placeholder="Email"

                        value={email}

                        onChange={(e)=>setEmail(e.target.value)}

                    />

                    <input

                        type="password"

                        className="border p-3 w-full mb-4 rounded"

                        placeholder="Password"

                        value={password}

                        onChange={(e)=>setPassword(e.target.value)}

                    />

                    <button

                        className="bg-green-600 text-white p-3 rounded w-full"

                        disabled={loading}

                    >

                        {

                            loading

                            ?

                            "Creating..."

                            :

                            "Register"

                        }

                    </button>

                </form>

                <p className="mt-4">

                    Already have an account?

                    <Link

                        to="/login"

                        className="text-blue-600 ml-2"

                    >

                        Login

                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Register;