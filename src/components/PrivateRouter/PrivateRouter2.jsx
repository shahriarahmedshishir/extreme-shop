import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import AuthContext from "../Context/AuthContext";

const PrivateRouter2 = ({ children }) => {
  const { user, isAdmin } = useContext(AuthContext);

  if (user && isAdmin) {
    return children;
  }
  return <Navigate to="/addproduct"></Navigate>;
};

export default PrivateRouter2;
