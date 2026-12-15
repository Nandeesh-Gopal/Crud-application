import {useState} from "react"
export default function DynamicForm() {
    const [fields,setFields]=useState([]);
    const [data,setData]=useState("");
    function addfield(){
        setFields([...fields,""])
        console.log(fields);
    }
    function handlechange(index,value){
        const newfields=[...fields];
        newfields[index]=value;
        setFields(newfields);
    }
    function deletethisfieled(index){
        const newfields= fields.filter((field,i)=>{
            return i !== index
        })
        setFields(newfields)
    }
    return (
        <div>
            <button onClick={addfield}>Add Field</button>
            {
                fields.map((fields,index)=>{
                   return( <div key={index}>
                        <input placeholder="Enterfieldname" onChange={(e)=>handlechange(index,e.target.value)}/>
                        <button onClick={()=>deletethisfieled(index)}>Delete this field</button>
                    </div>)
                })
            }
            <pre>{JSON.stringify(fields)}</pre>
        </div>
    )
}