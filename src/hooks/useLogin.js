import { useDispatch } from "react-redux";
import { login } from "../redux/slices/userSlice";
import toast from "react-hot-toast";

export const useLogin = () => {
    const dispatch = useDispatch();

    const handleLogin = async (credentials) => {
        try {
            const resultAction = await dispatch(login(credentials));
            console.log(resultAction)
            if (login.fulfilled.match(resultAction)) {
                toast.success("Login Successful");
                return { success: true };
            }
            if (login.rejected.match(resultAction)) {
                toast.error("Invalid Credentials");
                return { success: false };
            }
        } catch (error) {
            toast.error("Something went wrong");
            return { success: false };
        }
    };

    return { handleLogin };
};
