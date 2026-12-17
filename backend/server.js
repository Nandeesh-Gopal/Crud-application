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
        const sql="select * from sampe";
        db.query(sql,(err,result)=>{
            if(err){
                console.log("get request failure");
                return res.send("err while query "+result);
            }
            return res.status(200).json(result);
        })
    })
    app.post('/adduser',(req,res)=>{
        const {name,age,gender,dept,email,password}=req.body;
        const sql="insert into sample (name,age,gender,dept,email,password) values (?,?,?,?,?,?)";
        db.query(sql,[name,age,gender,dept,email,password],(err,result)=>{
            if(err){
                console.log(err);
                return res.status(500).json({success:false, message: err.sqlMessage });
            }
            console.log("Data Inserted Successfully and Logged in successfully")
            res.status(200).json({ success:true,message: "Data Inserted successfully and Logged in successfully" });
            return
        })
        
    });

    app.post('/login',(req,res)=>{
        const {email,password}=req.body;
        db.query("select name,password from sample where email=?",[email],(err,result)=>{
            if(err){
                console.log(err);
                return res.json({msg:err.sqlMessage})
            }
            if(result.length==0){
                return res.json({msg:"User not found"})
            }
            if(result[0].password==password){
                console.log(result)
                return res.json({"name":result[0].name,"loggedin":true, "msg":"User entered correct password"})
            }

            else{
                return res.json({msg:"Wrong Password"})
            }
        })

    })
    app.get("/get",(req,res)=>{
        console.log("Get request given");
        const {name}=req.body;
        if(name==null){
            db.query("select * from sample",(err,result)=>{
                if(err){
                    console.log("")
                    res.send(err)
                    return
                }
                console.log(result)
                res.send(result)
                return

            })
        }else{
            console.log(name);
        }
        const sql= "select * from sample where name = ?"
        db.query(sql,[name],(err,result)=>{
            if(err){
                console.log("There is an err")
                console.log(err);
                result.status(500).send(err)
                return
            }
            console.log("Query success")
            console.log(result)
            res.status(200).send(result[0])
            return;
        })
    
    })
    app.put("/update",(req,res)=>{
        const {email,name}=req.body;
        db.query("update sample set name= ? where email =?",(name,email),(err,res)=>{
            if(err){
                console.log(err);
                return res.send("err while updating the name");
            }
            return res.send("Updating the name was success")
        })
        
    });
    app.listen(3000, () => {
        console.log('Server is running on port 3000');
    });

    app.get("/students", (req, res) => {
        const sql = "SELECT * FROM student";
        db.query(sql, (err, result) => {
            if (err) {
                console.log("Error fetching students:", err);
                return res.status(500).json({ error: "Error fetching students" });
            }
            return res.json(result);
        });
    });

    app.post("/addstudent",(req,res)=>{
        db.query("show columns from student",(err,result)=>{
            if(err){
                console.log(err)
                return res.json({"msg":"errr"})
            }
            const allowedColumns= result.map((ress)=> ress.Field)
            const columns= Object.keys(req.body)
            if(columns.length ==0 || columns.some(col=>{
                !allowedColumns.includes(col) || col !== id
            })){
                return res.json({"msg":"invalid fields"})
            }
            const values= columns.map((col)=>req.body[col])
            const sql= `insert into students (${columns.map(c=>(`\`${c}\``))}) values (${values.map(c=>"?").join(", ")})`
            
            //continue here
        })
    })

    app.put("/updateStudent/:id", (req, res) => {

    const { id } = req.params;
    const { name, age, dept } = req.body;

    db.query(
        "UPDATE student SET name=?, age=?, dept=? WHERE id=?",
        [name, age, dept, id],
        (err, result) => {

            if (err) {
                return res.json({
                    status: "failed",
                    msg: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    status: "failed",
                    msg: "Student not found"
                });
            }

            res.json({
                status: "success",
                msg: "Student updated successfully"
            });
        }
    );
});

app.delete("/deletestudent/:id",(req,res)=>{
    const {id}=req.params;
    const sql="delete from student where id=?";
    db.query(sql,[id],(err,result)=>{
        if(err){
            console.log(err);
            return res.json({msg:"err while deleting the record"})
        }
        return res.json({msg:"Record deletion successfull"})
    })
})

app.post("/addnewfield",(req,res)=>{
    const {field,type}=req.body;
    const sql =`alter table student add ${field} ${type};`
    db.query(sql,(err)=>{
        if(err){
            console.log(err)
            return res.json({"msg":"err while adding new filed"})
        }
        return res.json({"msg":"field added successfully"})
    })
})

app.get("/getcolumnname",(req,res)=>{
    db.query("show columns from student",(err,result)=>{
        if(err){
            console.log(err);
            return res.json({"msg":"Error while fetching the table details"});
        }
        return res.send(result);
    })
})
app.delete("/deleteField",(req,res)=>{
    const {field}=req.body;
    const sql=`alter table student drop column ${field}`;
    db.query(sql,(err)=>{
        if(err){
            console.log(err);
            return res.json({"msg":"Some error while deleting a column"})
        }
        return res.json({"msg":"Deletion Done"})
    })
})