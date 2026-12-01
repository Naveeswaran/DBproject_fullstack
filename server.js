const express=require('express')
const morgan=require('morgan')
const cors=require('cors')
const bcrypt=require('bcrypt')
const connection=require('./config/db')
const product=require('./models/productmodels')
const limiter=require('./middlewares/ratelimit')
const Users=require('./models/usermodel')
const app=express();
const port=3000

app.use(express.json())
app.use(morgan('combined'))
app.use(cors())
app.use(limiter)

app.get('/health',(req,res)=>{
res.json({msg:"server is active 🟢"})
})

app.post('/products',async (req,res)=>{
try {
  await product.create(req.body)
  res.status(200).json({msg:"product saved"})
} catch (error) {
    res.json({msg:error.message})
}
})

app.post('/bulkproducts',async (req,res)=>{
try {
  await product.insertMany(req.body)
  res.status(201).json({msg:"product saved"})
} catch (error) {
    res.json({msg:error.message})
}
})

app.get('/products',async (req,res)=>{
try {
    let productslimit=req.query.maxlimit
  let fetchedproducts=await product.find().limit(productslimit);
  res.status(200).json(fetchedproducts)
} catch (error) {
    res.json({msg:error.message})
}
})

app.get('/product',async (req,res)=>{
try {
    let productid=req.query.pid
  let foundproduct=await product.findOne({id:productid})
  res.json(foundproduct)
} catch (error) {
    res.json({msg:error.message})
}
})

app.delete('/product/:id',async (req,res)=>{
try {
  let proid=req.params.id
 await product.findByIdAndDelete(proid);
  res.json({msg:"product is delted succesfully"})
} catch (error) {
    res.json({msg:error.message})
}
})

app.patch('/product/:id',async (req,res)=>{
try {
 let prodid=req.params.id
 await product.findByIdAndUpdate(prodid,req.body)
   res.json({msg:"product updated succesfully"})
} catch (error) {
    res.json({msg:error.message})
}
})

app.post('/register',async (req,res)=>{
  const {username,password,email,role}=req.body
  if(!username || !password || !email || !role){
    return res.json({msg:"Missing fields"})
  }
  let userfound=await Users.findOne({username})
  if(userfound){
    return res.json({msg:"User already exists"})
  }
  let hashedpassword=await bcrypt.hash(password,10)
  await Users.create({username,hashedpassword,email,role})
  res.json({msg:"Registration Successful"})
})



app.listen(port,()=>{
  console.log(`server is running on ${port}`)
connection();
})

module.exports=limiter