const express = require('express');
const db= require("./db.js")
const cors=require("cors")
const app = express();
app.use(cors({"origin":"https://localhost:5173"}))
app.use(express.json());
app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.post('/post',(req,res)=>{
    const {name,age,gender,dept}=req.body;
    const sql="insert into sample (name,age,gender,dept) values (?,?,?,?)";
    db.query(sql,[name,age,gender,dept],(err,result)=>{
        if(err){
            console.log(err);
        }
        else{
            console.log(result);
        }
    })
    res.SE
});
app.put("/update",(req,res)=>{
    const data=req.body;
    console.log(data);
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});