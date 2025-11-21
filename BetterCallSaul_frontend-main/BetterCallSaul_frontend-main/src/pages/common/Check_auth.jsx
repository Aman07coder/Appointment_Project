import { Navigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
const CheckAuth = ({ IsAuthenticated, User, children }) => {
  const location = useLocation();
  if (
    !IsAuthenticated &&
    !(location.pathname.includes('/login') || location.pathname.includes('/register'))
  ) {
    return <Navigate to="/login" />;
  }

  
  if (
    IsAuthenticated &&
    (location.pathname.includes('/login') || location.pathname.includes('/register'))
  ) {
      return <Navigate to="/" />;
  }
  if(IsAuthenticated && User ==="Advocate" && location.pathname.includes("/User")){
    toast.info("You cannot access this page")
    return <Navigate to="/"/>
  }
  
  return <>{children}</>;
};

export default CheckAuth;
