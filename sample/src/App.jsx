import { useState } from "react"

function App() {
  const [name,setname]=useState("");
  const [Gender,setGender]=useState("");
  const [age,setage]=useState(0);
  const [dept,setDept]=useState("");
  const [email,setEmail]=useState("");
   async function handlesubmit(e){
    console.log(e);
    e.preventDefault();
    console.log("submit clicked")
    const res= await fetch("http://localhost:3000/post",{
       method:"POST",
       headers:{"Content-Type":"application/json"},
       body:JSON.stringify({
         name:name,
         gender:Gender,
         email:email,
         age:age,
         dept:dept
       })});
     console.log(res)
}
  return (
    <>
      <h1>Hello</h1>
      <h3>Enter your Details</h3>
      <>{name}</>
      <form onSubmit={handlesubmit}>
        <input type="text" placeholder="Name" value={name} onChange={(e)=>setname(e.target.value)} /><br></br>
        <input type="text" placeholder="Gender (M/F)" value={Gender} onChange={(e)=>setGender(e.target.value)} /><br></br>
        <input type="number" placeholder="age" value={age} onChange={(e)=>setage(Number(e.target.value))} /><br></br>
        <input type="text" placeholder="email" value={email} onChange={(e)=>setEmail(e.target.value)}/><br></br>
        <input type="text" placeholder="Dept" value={dept} onChange={(e)=>setDept(e.target.value)} /><br></br>
        <button type="submit">submit</button>
      </form>
    </>
  )
}

export default App
