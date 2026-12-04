let Users=require('../models/usermodel')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const sendemail=require('../utils/gmail')

let signup=async (req,res)=>{
  const {username,password,email,role}=req.body
  if(!username || !password || !email || !role){
    return res.json({msg:"Missing fields"})
  }
  let userfound=await Users.findOne({username})
  if(userfound){
    return res.json({msg:"User already exists"})
  }
  let hashedpassword=await bcrypt.hash(password,10)
  await Users.create({username,password:hashedpassword,email,role})

  res.json({msg:"Registration Successful"})
  await sendemail(email,username) 
}


let signin=async (req,res)=>{
  const {email,password}=req.body
  //c1
  if(!email || !password){
    return res.json({msg:"Missing fields"})
  }

  //c2:check email is correct or not
  let userfound=await Users.findOne({email})
  if(!userfound){
    return res.json({msg:"Email or Password is wrong"})
  }

  //c3:check password is correct or not
  let ispassword=await bcrypt.compare(password,userfound.password)
  if(!ispassword){
    return res.json({msg:"Email or Password is wrong"})
  }  

  //c4:generate token
  const token=await jwt.sign({useremail:email,role:userfound.role,aud:'sece backend'},
    process.env.JWTSECRET,
    {expiresIn:'10d'}
  )

  res.json({msg:"Login Successful",token})

}

module.exports={signup,signin}