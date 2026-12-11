    const express = require('express');
    const db= require("./db.js")
    const cors=require("cors")
    const app = express();
    app.use(cors({origin:"http://localhost:5173"}))
    app.use(express.json());
    app.get('/', (req, res) => {
        res.send('Hello World!');
    });
    app.get("/alldata",(req,res)=>{
        const sql="select * from sample";
        db.query(sql,(err,result)=>{
            if(err){
                return res.send(result);
            }
            return res.status(200).json(result);
        })
    })
    app.post('/post',(req,res)=>{
        const {name,age,gender,dept,email}=req.body;
        const sql="insert into sample (name,age,gender,dept,email) values (?,?,?,?,?)";
        db.query(sql,[name,age,gender,dept,email],(err,result)=>{
            if(err){
                console.log(err);
                return res.status(500).send("Database error");
            }
            else{
                console.log(result);
            }
        })
        res.status(200).send("Data inserted successfully");
        return;
    });
    app.post("/get",(req,res)=>{
        const name=req.body.name;
        const sql= "select * from sample where name = ?"
        db.query(sql,[name],(err,result)=>{
            if(err){
                console.log("There is an err")
                console.log(err);
                result.status(500).send(err)
                return
            }
            res.status(200).send(result[0])
            return;
        })
    
    })
    app.put("/update",(req,res)=>{
        const data=req.body;
        
    });
    app.listen(3000, () => {
        console.log('Server is running on port 3000');
    });