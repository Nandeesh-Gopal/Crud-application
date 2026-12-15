import { useState } from "react"
import {FormControl,Button,TextField,FormLabel,FormControlLabel,Radio,RadioGroup,MenuItem
  ,Box,Typography
} from "@mui/material"
import Nav from "./pages/Nav.jsx"
import { useNavigate } from "react-router-dom";
function Register() {
  const navigate=useNavigate();
  const [name,setname]=useState("");
  const [Gender,setGender]=useState("");
  const [age,setage]=useState(0);
  const [dept,setDept]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
   async function handlesubmit(e){
    console.log(e);
    e.preventDefault(); // prevents reload of the page
    console.log("submit clicked")
    const res= await fetch(`${import.meta.env.VITE_url}/adduser`,{
       method:"POST",
       headers:{"Content-Type":"application/json"},
       body:JSON.stringify({
         name:name,
         gender:Gender,
         email:email,
         age:age,
         dept:dept,
         password:password
       })})
       const data=await res.json();
       if(data.success){
        localStorage.setItem("username",name)
        localStorage.setItem("isLoggedIn",true)
        navigate("/")
       }
       console.log(data.message);
    
}
  return (
    <>
      <Nav/>
      <Box sx={{ width: 350, margin: "50px auto" }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Employee Registration
      </Typography>

      <form onSubmit={handlesubmit}>

        <TextField
          label="Name"
          fullWidth
          margin="normal"
          onChange={(e) => setname(e.target.value)}
        />

        <FormControl sx={{ mt: 2 }}>
          <FormLabel>Gender</FormLabel>

          <RadioGroup
            row
            onChange={(e) => setGender(e.target.value)}
          >
            <FormControlLabel value="Male" control={<Radio />} label="Male" />
            <FormControlLabel value="Female" control={<Radio />} label="Female" />
          </RadioGroup>
        </FormControl>

        <TextField
          label="Age"
          type="number"
          fullWidth
          margin="normal"
          onChange={(e) => setage(e.target.value)}
        />

        <TextField
          select
          label="Department"
          fullWidth
          margin="normal"
          value={dept}
          onChange={(e) => setDept(e.target.value)}
        >
          <MenuItem value="IT">IT</MenuItem>
          <MenuItem value="HR">HR</MenuItem>
          <MenuItem value="Sales">Sales</MenuItem>
        </TextField>

        <TextField
          label="Email"
          type="email"
          fullWidth
          margin="normal"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          onChange={(e)=>setPassword(e.target.value)}
          required
        />
        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
        >
          Register
        </Button>

      </form>
    </Box>
    </>
  )
}

export default Register
