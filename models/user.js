const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const passportLocalMongoose=require("passport-local-mongoose").default;

const userSchema=new Schema({
    email:{
        type:String,
        required:true,
    }
});
userSchema.plugin(passportLocalMongoose);
//Humne yha passportLocalMongoose ko as a plugin use kiya hai kyuki ye automatically hi username,hashing,
//salting and hash password implement kr deta hai.
module.exports=mongoose.model("User",userSchema);

