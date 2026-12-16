import { useEffect } from "react";
export default function Useeffect(){
    useEffect(()=>{
        console.log("useEffect runs");
    },[])
    return(
        <>
          <h1>Working of useEffect</h1>
        </>
    )
}