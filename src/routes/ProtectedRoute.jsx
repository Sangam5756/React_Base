import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles = [] }) => {

  const [isAuthorized, setIsAuthorized] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {

    const user = JSON.parse(localStorage.getItem("user"));
    console.log("printing the user in authorized component", user)
    if (user && user.token) {
      setIsAuthorized(true);

    } else {
      toast.error("Please login...");
      setIsAuthorized(false);
    }

  }, [])

  if (isAuthorized === null) {

    return <div>Loading...</div>;
  }
  console.log("inside the protected route ", isAuthorized);
  if (!isAuthorized) {
    return navigate("/login");
  }
  return children;


}

export default ProtectedRoute