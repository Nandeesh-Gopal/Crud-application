import Nav from './pages/Nav.jsx'
import loggedin from './pages/Loggedin'
import { useState } from 'react'

export default function App() {
    const [name,setname]=useState("");
    const [email,setemail]=useState("");
    return(
        <>
            <Nav/>
            { loggedin() ? (<>hello {localStorage.getItem("username")}</>):(<></>)
            }
            <h1>Welcome to Employee Management System</h1>

            <>In the below boxes when i click clear in the first box it doesnt clear , but second works because the value is controlled</><br></br>
            <input onChange={(e)=>setname(e.target.value)} />
            <button onClick={()=>setname("")}>Clear</button>
            <h1>{name}</h1>
            <input value={email} onChange={(e)=>setemail(e.target.value)} />
            <button onClick={()=>setemail("")}>Clear</button>
            <h1>{email}</h1>
        </>
    )
}