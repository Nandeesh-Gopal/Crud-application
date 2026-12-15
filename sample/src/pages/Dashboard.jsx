import Nav from "./Nav.jsx"
export default function Dashboard(){
    const username = localStorage.getItem("username");
    
    return(
        <>
            <Nav/>
            <h1>Welcome to Dashboard</h1>
            <h6>This is protected page</h6>
        </>
    )
}