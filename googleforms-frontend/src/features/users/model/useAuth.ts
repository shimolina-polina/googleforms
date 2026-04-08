import axios, {isAxiosError} from "axios";
import {useUser} from "./useUser.ts";

export const api = axios.create({
    baseURL: 'http://localhost:3000',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    }
});

export const useAuth = () => {
    const {addUser, removeUser} = useUser();

    const login = async ({username, password}: {username: string, password: string}) => {
        try {
            const response = await api.post('/auth/login', { username, password })
            addUser(response.data.user)
        } catch (err) {
            throw err
        }
    }

    const logout = async () => {
        try {
            const response = await api.post('/auth/logout');
            removeUser()
            window.location.href = "login"
            return response.data;
        } catch (error) {
            console.error('Logout error:', error);
            throw error;
        }
    };

    const checkAuth = async () => {
        try {
            const response = await api.get('/auth/me');
            addUser(response.data.user)
        } catch (error) {
            if (isAxiosError(error) && error.response?.status === 401 && !window.location.href.includes("login")) {
                window.location.href = "login"
            }
            console.error('Check auth error:', error);
        }
    };




    return {login, logout, checkAuth};
}