const db=require("../config/db.js")

function addUser(req,res){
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
        
    }
function login (req,res){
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

    }
    module.exports={login,addUser}