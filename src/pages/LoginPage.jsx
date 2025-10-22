import { useNavigate } from "react-router-dom";
import { LoginForm } from "../components/LoginForm";
import { useLogin } from "../hooks/useLogin";

const LoginPage = () => {
  const navigate = useNavigate();
  const { handleLogin } = useLogin();

  const onLoginSubmit = async (credentials) => {
    const { success } = await handleLogin(credentials);
    if (success) navigate("/");
  };

  return (
    <div className="mx-2 px-2 w-full flex justify-center items-center">
      <LoginForm onSubmit={onLoginSubmit} />
    </div>
  );
};

export default LoginPage;
