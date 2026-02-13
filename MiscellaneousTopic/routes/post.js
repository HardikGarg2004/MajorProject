const express=require("express");
const router=express.Router();


//posts
//Index-users
router.get("/",(req,res)=>{
    res.send("Get for show post");
});

//show-users
router.get("/:id",(req,res)=>{
    res.send("Get for show post id");
});
//post-users
router.get("/",(req,res)=>{
    res.send("post for post");
});
//delete-users
router.get("/:id",(req,res)=>{
    res.send("delete for post id");
});

module.exports=router;