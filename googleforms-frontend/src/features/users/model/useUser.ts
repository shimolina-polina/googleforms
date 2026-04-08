import {useEffect, useState} from "react";

export const useUser = () => {
    const [user, setUser] = useState({id: -1, username: ""})

    const isUser = (data: unknown): data is {username: string, id: number} => {
        return typeof data === 'object' && data !== null && 'username' in data && 'id' in data;
    }

    useEffect(() => {
        try {
            const localUser = JSON.parse(localStorage.getItem("user") ?? "");
            if (localUser && isUser(localUser))
                setUser(localUser);
        } catch (e) {

        }

    }, []);

    const addUser = (user: {id: number, username: string}) => {
        localStorage.setItem("user", JSON.stringify(user))
    }

    const removeUser = () => {
        localStorage.removeItem("user")
    }

    return {
        user,
        addUser,
        removeUser,
    }

}