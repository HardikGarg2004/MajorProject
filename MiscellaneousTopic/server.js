// const express=require("express");
// const app=express();
// const users=require("./routes/user.js");
// const posts=require("./routes/post.js");
// const cookieParser=require("cookies-parser");


// app.get("/",(req,res)=>{
//     res.send("Hii, I am root");
// });

// app.listen(3000,()=>{
//     console.log("server listings on 3000");
// });

// app.use("/users",users);
// app.use("/posts",posts);
//Is line ko likhne ka kya matlab hai jitne bhi humare route hai unhe phele "/" match kiya jayega.
//

//------------------------------------
//Express Router
//------------------------------------

// //Index-users
// app.get("/users",(req,res)=>{
//     res.send("Get for show users");
// });

// //show-users
// app.get("/users/:id",(req,res)=>{
//     res.send("Get for show user id");
// });
// //post-users
// app.get("/users",(req,res)=>{
//     res.send("post for users");
// });
// //delete-users
// app.get("/users/:id",(req,res)=>{
//     res.send("delete for user id");
// });

// //posts
// //Index-users
// app.get("/posts",(req,res)=>{
//     res.send("Get for show post");
// });

// //show-users
// app.get("/posts/:id",(req,res)=>{
//     res.send("Get for show post id");
// });
// //post-users
// app.get("/posts",(req,res)=>{
//     res.send("post for post");
// });
// //delete-users
// app.get("/posts/:id",(req,res)=>{
//     res.send("delete for post id");
// });



//Yha file ka size bhaut baad gya hai tho express router help krega iss pure code ko Restructure krne me.
//Tho hum routes ke andar realted routes ko alag-alag krege.
//Then we create router object.tho app.get likhne ki needs nhi hai kyuki app likhne ki access nhi 
//Lekin humare pass router ki access hai tho sare app ko replace kr dege with router.
//But humne abhi sabhi route yani different-different path the unko router object ki form me require tho kr liya.
//Lekin unhe hume use krna padega aur use krne ke liye we write app.use. 

//--------------------------------------
//COOKIES
//--------------------------------------

// app.get("/getcookies",(req,res)=>{
//     res.cookie("greet","namsete")
//     res.cookie("greet","hello");
//     res.send("sent you some cookies");
// });

//COOKIES PARSER
// app.get("/",(req,res)=>{
//     console.dir(req.cookies);
//     res.send("Hii, I am root");
// });

// app.use(cookieParser());
// app.get("/",(req,res)=>{
//     let{name="anonymous"}=req.cookies;
//     res.send(`Hii ${name}`);
// });

//SIGNED COOKIES
//send signed cookies
// app.get("/getsignedcookies",(req,res)=>{
    
// }) 


//EXPRESS SESSION
// const express=require("express");
// const app=express();
// const users=require("./routes/user.js");
// const posts=require("./routes/post.js");
// const session=require("express-session");


// const sessionOptions={
// secret:"mysupersecretstring",
// resave:false, 
// saveUninitialized:true,
// };

// app.use(session(sessionOptions));

// // app.get("/test",(req,res)=>{
// //     res.send("test sucessful!");
// // });

// app.listen(3000,()=>{
//     console.log("server is listeninig to 3000");
// });



// app.get("/reqcount",(req,res)=>{
//     if(req.session.count){
//         req.session.count++;
//     }else{
//         req.session.count=1;
//     }
    
//     res.send(`You sent a request ${req.session.count} times`);
// });


// //Storing and UsingInfo

// app.get("/register",(req,res)=>{
//     let{name="anonymous"}=req.query;
//     // console.log(req.session);
//     req.session.name=name;
//     console.log(req.session.name);
//     // res.send(name);
//     res.redirect("/hello");
// });

// app.get("/hello",(req,res)=>{
//     res.send(`hello ,${req.session.name}`);
// });

//connect-flash
const express=require("express");
const app=express();
const session=require("express-session");
const flash=require("connect-flash");
const path=require("path");

app.set("view engine","ejs");
app.set("viwes", path.join(__dirname,"views"));

app.listen(3000,()=>{
    console.log("server is listeninig to 3000");
});

const sessionOptions={
secret:"mysupersecretstring",
resave:false, 
saveUninitialized:true,
};

app.use(session(sessionOptions));
app.use(flash());

// app.get("/register",(req,res)=>{
//     let{name="anonymous"}=req.query;
//     req.session.name=name;
//     req.flash("success","user registered sucessfully!");
//     res.redirect("/hello");
// });

// app.get("/hello",(req,res)=>{
// //  res.render("page.ejs",{name:req.session.name,msg:req.flash("sucesss")});
// });


//res.locals

app.get("/register",(req,res)=>{
    let{name="anonymous"}=req.query;
    req.session.name=name;
    if(name==="anonymous"){
        req.flash("error","user not registered!");
    }else{
        req.flash("success","user registered sucessfully!");
    }
    
    res.redirect("/hello");
});

app.get("/hello",(req,res)=>{
 res.locals.successMsg=req.flash("success");
  res.locals.errorMsg=req.flash("error");
 res.render("page.ejs",{name:req.session.name});
});