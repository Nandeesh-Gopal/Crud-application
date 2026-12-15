import {Navigate,Outlet} from "react-router-dom";
export default function ProtectedRoute() {
    const isLoggedIn= localStorage.getItem("isLoggedIn");
    if(!isLoggedIn){
        alert("You are not logged in. Please login to access this page.");
        return <Navigate to="/login"/>;
    }
    return <Outlet/>;
}
