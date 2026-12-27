
import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { UserContext } from "../context/UserContext";

function PrivateRoute() {
  const { user } = useContext(UserContext);

  if (!user) {
    return <Navigate to="/register" replace />;
  }

  return <Outlet />;
}

export default PrivateRoute;
