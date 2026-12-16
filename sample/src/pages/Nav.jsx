import { Typography, Button, AppBar,Toolbar } from "@mui/material"
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Nav() {
    const navigate = useNavigate();
    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("isLoggedIn"));
    function handleLogout() {
        alert("You have been logged out.");
        localStorage.removeItem("isLoggedIn");
        setIsLoggedIn(false);
        navigate("/");
    }
    return(
        <>
                <AppBar position="static" >
                    <Toolbar sx={{display:"flex",justifyContent:"space-between"}}>
                    <Typography variant="h6">
                        Employee Management
                    </Typography>
                    <div>
                    <Button color="white" component={Link} to="/">Home</Button>
                    <Button color="white" component={Link} to="/register">Register</Button>
                    {!isLoggedIn ?(
                    <Button color="white" component={Link} to="/login">Login</Button>):( <>
                        <Button color="white" onClick={() => {handleLogout()}}>Logout</Button>
                        <Button color="white" component={Link} to="/dashboard">Dashboard</Button>
                        <Button color="white" component={Link} to="/student">Student</Button>
                        <Button color="white" component={Link} to="/dynamicform">Dynamic form</Button>
                        </>

                    )
}
                    </div>
                    </Toolbar>
                </AppBar>
        </>
    )
}