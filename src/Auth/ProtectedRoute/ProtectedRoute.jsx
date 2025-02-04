import React, { useContext } from "react";
import Login from "../../Pages/Login/Login";
import { Navigate } from "react-router-dom";
import { authContext } from "../../Contexts/AuthContext";

export default function ProtectedRoute({ children }) {
  const {isLoggedin} = useContext(authContext)

  return (
    <div>
      {isLoggedin ? children : <Login/>}
    </div>
  );
}
