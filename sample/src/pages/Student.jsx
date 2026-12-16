import { useEffect, useState } from "react";
import { Table, TableHead, TableRow, TableCell, TableBody, Dialog,Button, Typography, DialogTitle, DialogContent, TextField, DialogActions } from "@mui/material";
import Nav from "./Nav.jsx";

export default function Student(){
        
    const [open,setstate]=useState(false)
    const [students, setStudents] = useState([]);
    const [name,setname]=useState("");
    const [age,setage]=useState(0);
    const [dept,setdept]=useState("");
    const [editId,setEditID]=useState(null)
    const [count,setcount]=useState("")
    useEffect(() => {
        console.log("Use Effect runs")
        async function fetchStudents() {
            const res = await fetch(`${import.meta.env.VITE_url}/students`);
            const data = await res.json();
            setStudents(data);
        }
        fetchStudents();
    }, []);
    function handleopen(){
        setstate(true);
    }
    function handleclose(){
        setstate(false)
        
    }
    async function handlesubmit(e) {
    e.preventDefault();

    const url = editId
        ? `${import.meta.env.VITE_url}/updateStudent/${editId}`
        : `${import.meta.env.VITE_url}/addStudent`;

    const method = editId ? "PUT" : "POST";

    try {
        const res = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                age: age,
                dept: dept
            })
        });

        const data = await res.json();

        if (!res.ok || data.status === "failed") {
            alert(data.msg);
            return;
        }

        alert(data.msg);

        const response = await fetch(`${import.meta.env.VITE_url}/students`);
        const updatedStudents = await response.json();

        setStudents(updatedStudents);

        setname("");
        setage(0);
        setdept("");
        setEditID(null);
        handleclose();

    } catch (error) {
        console.log(error);
        alert("Something went wrong");
    }
}
    function handleEdit(student){
        setEditID(student.id);
        setname(student.name);
        setage(student.age);
        setdept(student.dept)

        setstate(true)
    }
    async function handleDelete(id){
        const res =await fetch(`${import.meta.env.VITE_url}/deletestudent/${id}`,{
            method:"DELETE"
        });
        const data =await res.json();
        setcount(data.msg)
    }

    return(
        <div>
            <Nav/>
            <h1>Student Dashboard</h1>
            <p>Welcome to your dashboard!</p>
            <Button variant="contained" onClick={handleopen}>
                Add Student 
            </Button>
            <Dialog open={open} onClose={handleclose}>
                <DialogTitle>
                    <Typography>Enter Student Details</Typography>
                </DialogTitle>
                <DialogContent>
                    <TextField value={name} type="text" placeholder="Name" onChange={(e)=>setname(e.target.value)}></TextField>
                    <TextField value={age} type="number" placeholder="Age" onChange={(e)=>setage(Number(e.target.value))}></TextField>
                    <TextField value={dept} type="text" placeholder="Dept" onChange={(e)=>setdept(e.target.value)}></TextField>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleclose}>Cancel</Button>
                    <Button onClick={handlesubmit}>Save</Button>
                </DialogActions>
            </Dialog>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Age</TableCell>
                        <TableCell>Dept</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {students.map((student) => (
                        <TableRow key={student.id}>
                            <TableCell>{student.name}</TableCell>
                            <TableCell>{student.age}</TableCell>
                            <TableCell>{student.dept}</TableCell>
                            <TableCell>
                                <Button variant="contained" onClick={()=>handleEdit(student)}>Edit</Button>
                            </TableCell>
                            <TableCell>
                                <Button variant="contained" onClick={()=>handleDelete(student.id)}>Delete</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}