import {Box,Typography,TextField,Button} from "@mui/material"
import {useNavigate} from "react-router-dom"
import { useState } from "react";
import Nav from "./Nav.jsx"
export default function Login(){
    const navigate=useNavigate();
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    async function handleLogin(e){
        e.preventDefault();
        const res= await fetch(`${import.meta.env.VITE_url}/login`,{
            method:"Post",
            headers:{"Content-Type":"Application/json"},
            body: JSON.stringify({
                email:email,
                password:password
            })
        })
        const data= await res.json();
        if(data.loggedin){
            localStorage.setItem("isLoggedIn",true);
            console.log(data.name)
            localStorage.setItem("username",data.name);
            navigate("/");
        }
        console.log(data.msg);
        alert(data.msg  )
    }
    return(
        <>
        <Nav/>
        <Box sx={{ width: 350, margin: "50px auto" }}>
            <Typography variant="h5">
                Login
            </Typography>
            <TextField type="email" label="Email" onChange={(e)=>setEmail(e.target.value)} fullWidth margin="normal" required/>
            <TextField type="password" label="Password" onChange={(e)=>setPassword(e.target.value)} fullWidth margin="normal" required/>
            <Button variant="contained" sx={{mt:2}} onClick={handleLogin}>Login</Button>
        </Box>
        </>
    )
}