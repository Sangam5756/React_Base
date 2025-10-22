// components/LoginForm.jsx
import { useState } from "react";

export const LoginForm = ({ onSubmit }) => {
    const [email, setEmail] = useState("sangammunde27@gmail.com");
    const [password, setPassword] = useState("Sangam@wsad");

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ email, password });
    };

    return (
        <form className="flex flex-col mt-2 gap-4" onSubmit={handleSubmit}>
            <div className="flex gap-4">
                <label htmlFor="email">Email:</label>
                <input
                    id="email"
                    className="bg-slate-200 w-full rounded-md px-2"
                    type="email"
                    placeholder="Enter the Email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div className="flex gap-4">
                <label htmlFor="password">Password:</label>
                <input
                    id="password"
                    className="bg-slate-200 rounded-md px-2"
                    type="password"
                    placeholder="Enter the Password"
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <button
                className="bg-blue-500 px-2 py-1 rounded-md w-fit self-center hover:bg-blue-800 cursor-pointer"
                type="submit"
            >
                Login
            </button>
        </form>
    );
};
export default LoginForm;