const {signup,signin}=require('../Controllers/usercontroller')
const express=require('express')
let router=express.Router()
router.post('/register',signup)
router.post('/login',signin)

module.exports=router