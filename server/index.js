const express=require('express')
const app=express()
const cors=require('cors')
app.use(cors())
app.get("/",(req,res)=>{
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