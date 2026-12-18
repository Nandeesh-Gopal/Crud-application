import { useEffect, useState } from "react";
import {
        Table,
        TableHead,
        TableRow,
        TableCell, 
        TableBody,
        Dialog,
        Button, 
        Typography, 
        DialogTitle, 
        DialogContent, 
        TextField, 
        Box, 
        DialogActions,
        Select,
        MenuItem
} from "@mui/material";
import Nav from "./Nav.jsx";

export default function Student(){
    const [formData,setFormData]=useState({})
    const [open1,setstate1]=useState(false)
    const [open2,setstate2]=useState(false)
    const [open,setstate]=useState(false)
    const [students, setStudents] = useState([]);
    const [name,setname]=useState("");
    const [age,setage]=useState(0);
    const [dept,setdept]=useState("");
    const [field,setField]=useState("");
    const [fieldType,setFieldType]=useState("");
    const [fields,setFields]=useState([]);
    const [editId,setEditID]=useState(null)

    function handlechange(e){
        const {name,value}=e.target;
        setFormData((prev)=>({
            ...prev,
            [name]:value
        }))
    }
    // useEffect is used for handling the sideEffects like fetching the data
    useEffect(() => { 
        async function fetchStudents() {
            const res = await fetch(`${import.meta.env.VITE_url}/students`);
            const data = await res.json();
            setStudents(data);
        }

        async function  fetchfields() {     
            const res=await fetch(`${import.meta.env.VITE_url}/getcolumnname`);
            const data= await res.json();
            setFields(data)
        }
        fetchStudents();
        fetchfields();
    }, []);

    //handle opening and closing of the add student dialogue box
    function handleopen(){
        setstate(true);
    }
    function handleclose(){
        setstate(false) 
    }

    // Adding the Student Data below function handles adding the student data into the database, and also handles in editing the record
    async function handlesubmit(e) {
        e.preventDefault();
        console.log(formData);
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
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            if (!res.ok || data.status === "failed") {
                alert(data.msg);
                return;
            }

            console.log(data.msg);

            const response = await fetch(`${import.meta.env.VITE_url}/students`);
            const updatedStudents = await response.json();

            setStudents(updatedStudents);
            setFormData({})
            setname("");
            setage(0);
            setdept("");
            setEditID(null);
            handleclose();

        }catch (error) {
            console.log(error);
            alert("Something went wrong")
        }
    }
    //Deleting indivudual student record
    async function handleDelete(id){
        const res =await fetch(`${import.meta.env.VITE_url}/deletestudent/${id}`,{
            method:"DELETE"
        });
        if(res.ok){
            console.log("Sucessfull deletion");
        }
        else{
            console.log("Some err in the deletion of the student record")
        }
        const res1=await fetch(`${import.meta.env.VITE_url}/students`);
        const data= await res1.json();

        setStudents(data);
    }
    //handle open add field Dialogue box 
    function handleopen1(){
        setstate1(true);
    }
    function Addfieldcancel(){
        setstate1(false)
    }
    async function Addfield(e){
        e.preventDefault();
        const res=await fetch(`${import.meta.env.VITE_url}/addnewfield`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({
                field:field,
                type:fieldType
            })
        })
        const data = await res.json();
        console.log(data.msg);
        
        setstate1(false);
        setField("");
        setFieldType("");
         const res1=await fetch(`${import.meta.env.VITE_url}/getcolumnname`);
            const data1= await res1.json();
            setFields(data1);
    }
    async function deleteField(data1){
        const res= await fetch(`${import.meta.env.VITE_url}/deleteField`,{
            method:"DELETE",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({
                field:data1
            })
        })
        const data=await res.json();
        console.log(data.msg);

         const res1=await fetch(`${import.meta.env.VITE_url}/getcolumnname`);
            const data2= await res1.json();
            setFields(data2);
            
    }
    function handleEdit(student){
        setEditID(student.id);
        const {id, ...studentData}=student;
        setFormData(studentData);
        setstate(true);
    }
    return(
        <div>
            <Nav/>
            <h1>Student Dashboard</h1>
            <p>Welcome to your dashboard!</p>
            <Button variant="contained" onClick={handleopen}>
                Add Student 
            </Button>
            <Button variant="contained" onClick={handleopen1} sx={{ml:2}}>
                Add field
            </Button>
            <Button onClick={()=>setstate2(true)} sx={{ml:2}} >
                Delete field
            </Button>
            <Dialog open={open2}>
                <DialogTitle>All Fields</DialogTitle>
                <DialogContent>
                    {
                        fields.map((field)=>{
                            const data=field.Field;
                            if(data=="id"){
                                return(<></>)
                            }
                            return(
                                <Box sx={{display:"flex", justifyContent:"space-between"}}>
                                {data}
                                <Button onClick={()=>deleteField(data)}> Delete </Button>
                                <br></br></Box>
                            )
                        })
                    }
                </DialogContent>
                <DialogActions>
                    <Button onClick={()=>setstate2(false)}>close</Button>
                </DialogActions>
            </Dialog>
            <Dialog open={open1}>
                <DialogTitle>
                    Enter New field details
                </DialogTitle>
                <DialogContent>
                    <TextField value={field} type="text" placeholder="Field name" onChange={(e)=>setField(e.target.value)} required></TextField>
<Select value={fieldType} onChange={(e)=>setFieldType(e.target.value)} required>
                                <MenuItem value="text">Text</MenuItem>
                                <MenuItem value="int">Number</MenuItem>
                                <MenuItem value="date">Date</MenuItem>
                            </Select>                </DialogContent>
                <DialogActions>
                    <Button onClick={Addfield}>Add Field</Button>
                    <Button onClick={Addfieldcancel}>cancel</Button>
                </DialogActions>
            </Dialog>
            <Dialog open={open} onClose={handleclose}>
                <DialogTitle>
                    <Typography>Enter Student Details</Typography>
                </DialogTitle>
                <DialogContent>
                   {/* <TextField value={name} type="text" placeholder="Name" onChange={(e)=>setname(e.target.value)}></TextField>
                    <TextField value={age} type="number" placeholder="Age" onChange={(e)=>setage(Number(e.target.value))}></TextField>
                    <TextField value={dept} type="text" placeholder="Dept" onChange={(e)=>setdept(e.target.value)}></TextField>*/}
                    {
                        fields.filter((field)=> field.Field !== "id").map((field)=>{
                            return(
                                <TextField name={field.Field} label={field.Field} value={formData[field.Field]?? ""} onChange={handlechange}></TextField>
                            )
                        })
                    } 
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleclose}>Cancel</Button>
                    <Button onClick={handlesubmit}>Save</Button>
                </DialogActions>
            </Dialog>
            <Table>
                <TableHead>
                    <TableRow>
                        {
                            fields.map((curr)=>{
                                 return <TableCell key={curr.Field}>{curr.Field}</TableCell>
                            })
                        }
                    </TableRow>
                </TableHead>
                <TableBody>
                    {students.map((student) => (
                        <TableRow key={student.id}>
                            {
                                fields.map((curr)=>{
                                    const sample=curr.Field;
                                    return(
                                        <TableCell key={curr.Field}>{student[sample]}</TableCell>
                                    )
                                })
                            }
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