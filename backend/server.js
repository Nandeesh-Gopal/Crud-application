const express = require('express');
const cors=require("cors")
const app = express();
app.use(cors({"origin":"https://localhost:5173"}))
app.use(express.json());
app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.post('/post',(req,res)=>{
    console.log("post request received");
    const data=req.body;
    console.log(data);
});
app.put("/update",(req,res)=>{
    const data=req.body;
    console.log(data);
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});