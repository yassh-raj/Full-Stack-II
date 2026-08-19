import React from 'react'
import { Navigate } from 'react-router'

function ProtectedRoutes({ children }) {
  const loggedin = localStorage.getItem("loggedIn")
  if (!loggedin) {
    return <Navigate to="/login" replace />
  }
  else {
    return children
  }
  
}
export default ProtectedRoutes