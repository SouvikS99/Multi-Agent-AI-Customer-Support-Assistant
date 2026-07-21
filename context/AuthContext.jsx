import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const token = localStorage.getItem("token");

        if (token) {

            setUser({
                token,
            });

        }

        setLoading(false);

    }, []);

    const loginUser = (token) => {

        localStorage.setItem(
            "token",
            token
        );

        setUser({
            token,
        });

    };

    const logoutUser = () => {

        localStorage.removeItem("token");

        setUser(null);

    };

    return (

        <AuthContext.Provider

            value={{
                user,
                loginUser,
                logoutUser,
                loading,
            }}

        >

            {children}

        </AuthContext.Provider>

    );
}