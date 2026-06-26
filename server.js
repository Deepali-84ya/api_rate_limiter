const express=require("express");
const apiRoutes=require("./routes/api");
const rateLimiter=require("./middleware/rateLimiter");
const app=express();app.use(express.json());app.use("/api",rateLimiter,apiRoutes);
app.get("/",(req,res)=>res.send("API Rate Limiting Project"));
app.listen(3000,()=>console.log("Server running on port 3000"));