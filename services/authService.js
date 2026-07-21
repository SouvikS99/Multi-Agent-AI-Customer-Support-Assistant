import API from "./api";

export const register = async (userData) => {

    return API.post(
        "/auth/register",
        userData
    );

};

export const login = async (credentials) => {

    return API.post(
        "/auth/login",
        credentials
    );

};