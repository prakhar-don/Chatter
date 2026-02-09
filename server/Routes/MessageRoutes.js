import express from "express";
const router= express.Router();

 router.get("/get",(req,res)=>{
     res.send("Get messages route");
 });


export default router;