const express=require("express");
const router=express.Router();


//Index-users
router.get("/",(req,res)=>{
    res.send("Get for show users");
});

//show-users
router.get("/:id",(req,res)=>{
    res.send("Get for show user id");
});
//post-users
router.get("/",(req,res)=>{
    res.send("post for users");
});
//delete-users
router.get("/:id",(req,res)=>{
    res.send("delete for user id");
});

module.exports=router;