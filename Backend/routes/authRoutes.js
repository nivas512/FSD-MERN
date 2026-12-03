const express=require("express")
const router=express.Router();
const {registerUser, loginuser}=require("../controller/authcontroller")
const authmiddleware=require("../middleware/authmiddleware");
const authorizedrole=require("../middleware/rolemiddleware");
const { getusers,getuserbyid }=require("../controller/usercontroller");

router.post("/register",registerUser);
router.post("/login",loginuser);
router.get("/getusers",authmiddleware,authorizedrole("admin"),getusers)

router.get("/getusers",authmiddleware,authorizedrole("admin"),getuserbyid)

module.exports = router;