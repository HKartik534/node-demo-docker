const express=require('express')
const path=require('path')
const app=express()
const cors=require('cors')
app.use(cors())
app.use(express.static(path.join(__dirname,"public")))
app.get("/api",(req,res)=>{
    res.send({
        status:500,
        success:true,
        message:"Server started"
    })
    console.log("Server started");
})

app.listen(5000,()=>{
    console.log("Server is listening on port ",5000);
    
})