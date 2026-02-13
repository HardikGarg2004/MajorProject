const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const Listing=require("../models/listing.js");
const {isLoggedIn,isOwner,ValidateListing}=require("../middleware.js");
const ListingController=require("../controllers/listing.js");



//NEW ROUTE


//INDEX ROUTE
router.get("/",wrapAsync(ListingController.index));

router.get("/new",isLoggedIn(ListingController.renderNewForm));

//CREATE ROUTE
router.post("/", isLoggedIn,ValidateListing, wrapAsync(ListingController.createListing));

//Edit Route
router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync(ListingController.EditListing));
//Update Route
router.put("/:id", isLoggedIn,isOwner,ValidateListing, wrapAsync(ListingController.updateListing));

//Delete Route
router.delete("/:id",isLoggedIn ,isOwner,wrapAsync(ListingController.deleteListing));

//Show Route 
router.get("/:id", wrapAsync(ListingController.showListing));

module.exports=router;