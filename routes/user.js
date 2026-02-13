const express=require("express");
const router=express.Router();
const User=require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userContoller=require("../controllers/users.js");


//-----------------------
//Signup User
//--------------------------

router.get("/signup",userContoller.renderSignupForm);


router.post("/signup",wrapAsync(userContoller.signup));


//--------------------
// LOGIN User
//---------------------
router.get("/login",userContoller.renderLoginForm);

router.post("/login",
  saveRedirectUrl,
  passport.authenticate("local",
    {
    failureRedirect:"/login",
    failureFlash:true,
  }), 
userContoller.login
);


// router.post("/login", (req, res, next) => {
//   console.log("LOGIN BODY:", req.body);
//   next();
// }),
// passport.authenticate("local", {
//   failureRedirect: "/login",
//   failureFlash: true,
// }),
// userContoller.login;

//res.redirect("req.session.redirectUrl");//Abhi Agar hum yha ise access krne ki kosis krege tho ye empty error dega
//kyuki passport by default req.session ko reset kr deta hai
//yani agar humare middleware ne koi extra information uske andar store krayi hogi tho like redirect ko store kraya hoga tho user.js
// ke andar jha /login hai vha pe passport kya krega ki session ke andar se redirectUrl ko delete kr dega
//Tho islye hum redirectUrl ko apne locals ke andar store krva lete hai aur passport ko accesss nhi locals ko delete krne ki. 


//---------------------------------
// Logout User
//--------------------------------

router.get("/logout",userContoller.logout);

module.exports=router;