import { useEffect } from "react"

function Alldata(){
    useEffect(()=>{
        //async function returns a promise
        async function fetchdata() {
            const res=await fetch("http://localhost:3000/get");
            console.log(res.data);
        }
        fetchdata();
    },[])
    return (
        <>
            <h1>All Data</h1>
        </>
    )
}
export default Alldata