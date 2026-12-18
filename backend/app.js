const express=require("express")
const cors=require("cors")

const app=express();

const studentRoutes=require("./routes/studentRoutes.js")
const authRoutes=require("./routes/authRoutes.js")
const fieldRoutes = require("./routes/fieldRoutes.js");

app.use(cors({origin:"http://localhost:5173"}))
app.use(express.json())
app.use("/",studentRoutes);
app.use("/",authRoutes)
app.use("/", fieldRoutes);

module.exports=app;