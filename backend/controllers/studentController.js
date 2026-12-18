const db= require("../config/db")
function getStudents(req, res) {
        const sql = "SELECT * FROM student";
        db.query(sql, (err, result) => {
            if (err) {
                console.log("Error fetching students:", err);
                return res.status(500).json({ error: "Error fetching students" });
            }
            return res.json(result);
        });
}
function addStudent(req,res){
        db.query("show columns from student",(err,result)=>{
            if(err){
                console.log(err)
                return res.json({"msg":"errr"})
            }
            const allowedColumns= result.map((ress)=> ress.Field)
            const columns= Object.keys(req.body)
            if(columns.length ==0 || columns.some(col=>
                !allowedColumns.includes(col) || col === "id"
            )){
                return res.json({"msg":"invalid fields"})
            }
            const values= columns.map((col)=>req.body[col])
            const sql= `insert into student (${columns.map(c=>(`\`${c}\``)).join(", ")}) values (${values.map(c=>"?").join(", ")})`
            db.query(sql,values,(err,result)=>{
                if(err){
                    console.log(err);
                    return res.json({"msg":"Some error while inserting the data"})
                }
                return res.json({"msg":"data inserted successfully"})
            })
        })
    }

function updateStudent (req, res){
    const req_field=Object.keys(req.body)
    db.query("show columns from student",(err,result)=>{
        if(err){
            console.log(err);
            return res.json({"msg":"some err while updateing"})
        }
        const act_field= result.map((result)=>result.Field)
        if(req_field.length ==0 || 
            req_field.some(col=>
                !act_field.includes(col) || col === "id"
            )){
                return res.json({"msg":"invalid fields"})
            }
        const sql=`update student set ${req_field.map((curr)=> `\`${curr}\`= ?`).join(", ")} where id = ?`;
        const values = req_field.map((col)=>req.body[col]);
        values[values.length]=req.params.id;
        db.query(sql,values,(err,result)=>{
            if(err){
                console.log(err);
                return res.json({"msg":"err in the updataion"})
            }
            return res.json({"msg":"success"})
        })
    })
    

            
}

function deleteStudent(req,res){
    const {id}=req.params;
    const sql="delete from student where id=?";
    db.query(sql,[id],(err,result)=>{
        if(err){
            console.log(err);
            return res.json({msg:"err while deleting the record"})
        }
        return res.json({msg:"Record deletion successfull"})
    })
}
module.exports={getStudents,addStudent,updateStudent,deleteStudent}