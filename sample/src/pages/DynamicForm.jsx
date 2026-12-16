import {useState} from "react"
import { Button,Select,MenuItem,TextField, Typography, FormControl, Box} from "@mui/material"
import Nav from "./Nav.jsx"

export default function DynamicForm() {
    const [fields,setFields]=useState([]);
    function addfield(){
        setFields([...fields,{name:"",type:"text"}])
    }
    function handlechange(index,value){
        const newfields=[...fields];
        newfields[index]={... newfields[index],name:value};
        setFields(newfields);
    }
    function handlechangetype(index,value){
        const newfields=[...fields];
        newfields[index]={...newfields[index],type:value};
        setFields(newfields)
    }
    function deletethisfieled(index){
        const newfields= fields.filter((field,i)=>{
            return i !== index // if this condition fails then it will be deleted in the new arrayx`
        })
        setFields(newfields)
    }
    return (
        <div>
            <Nav/>
            <Button variant="contained" onClick={addfield} sx={{ m: 2 }}>
                Add Field
                </Button>
            {
                fields.map((field,index)=>{
                   return( <div key={index}>
                    <Box sx={{width:350 , mb:2}}>
                        <TextField placeholder="Enterfieldname" fullWidth value={field.name} onChange={(e)=>handlechange(index,e.target.value)} />
                        <FormControl fullWidth >
                            <Typography variant="h6" sx={{mb:1}}>Data Type:</Typography>
                            <Select value={field.type} onChange={(e)=>handlechangetype(index,e.target.value)}>
                                <MenuItem value="email">email</MenuItem>
                                <MenuItem value="text">Text</MenuItem>
                                <MenuItem value="number">Number</MenuItem>
                                <MenuItem value="date">Date</MenuItem>
                            </Select>

                        </FormControl>
                        <Button variant="contained" sx={{mt:2, width:200, alignItems:"center"}} onClick={()=>deletethisfieled(index)}>Delete this field</Button>
                    </Box>
                    </div>
                    )
                })
            }
            <pre>{JSON.stringify(fields)}</pre>
            <Typography>Form Preview</Typography>
            {
                fields.map((field)=>{
                    return(
                        <Box key={field.id} sx={{width:350,m:2}}>
                            <Typography>{field.name}</Typography>
                            <TextField label={field.name} type={field.type} fullWidth placeholder={field.name}></TextField>
                        </Box>
                    )
                })
            }
        </div>
    )
}