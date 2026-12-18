const express=require("express")
const router =express.Router();// router works like mini express application
const {getStudents, addStudent, updateStudent, deleteStudent}=require("../controllers/studentController.js")

router.get("/students",getStudents)
router.post("/addstudent",addStudent)
router.put("/updateStudent/:id",updateStudent)
router.delete("/deletestudent/:id",deleteStudent)
module.exports=router;