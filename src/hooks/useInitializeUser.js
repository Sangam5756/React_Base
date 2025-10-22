import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/slices/userSlice";

export const useInitializeUser = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (!storedUser) return;

        try {
            const user = JSON.parse(storedUser);
            if (user?.token) {
                dispatch(setUser(user));
            }
        } catch (err) {
            console.error("Failed to parse user from localStorage", err);
        }
    }, [dispatch]);
};
