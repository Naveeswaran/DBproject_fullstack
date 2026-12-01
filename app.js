const express = require('express')
let products = require('./products')
const mongoose=require('mongoose')
const product=require('./models/productmodels')
let cors= require('cors')
const app = express()
const port = 3000

let logger=(req,res,next)=>{
  console.log(req.method,Date.now(),"middleware passed")
  next();
}
app.use(logger)
app.use(express.json)

app.use(cors({
  origin:'http://localhost:5173'
}))

//app.METHOD(PATH,HANDLER)

async function connection(){
  await mongoose.connect('mongodb://localhost:27017/SECEDB')
}

let productSchema=new mongoose.Schema({
  title:{type:String,required:true},
  price:{type:Number,required:true},
  image:{type:String,required:true}
})

let productModel=mongoose.model('products',productSchema)


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/products',(req,res)=>{
  res.json(products)
})

//create a route where seller can post the products
app.post('/products',(req,res)=>{
// logic
const{id,title,price,image}=req.body
let newproduct={id,title,price,image}
products.push(newproduct)
res.json({msg:"product saved successfully"})
})


app.get('/products/:productid',(req,res)=>{
  let id = req.params.productid
  res.json(products[id-1])
})

app.listen(port, async () => {
  console.log(`server is running on port ${port}`)

  connection()
  console.log("db is connected")

  // await productModel.create({
  //   title:"iphone17",
  //   price:120000,
  //   image:"http:iphone.jpeg"
  // })

  // await productModel.insertMany([{
  //   title:"iphone17 pro",
  //   price:98000,
  //   image:"http:iphone.jpeg"
  // },
  // {
  //   title:"iphone16",
  //   price:80000,
  //   image:"http:iphone.jpeg"
  // }])

  // let p=await productModel.find()
  //   console.log(p)

  // let q=await productModel.find({title:"iphone 16"})
  //   console.log(q)

//   let q=await productModel.findOne({title:"iphone16"})
//     console.log(q)

// let q=await productModel.findById('6b0d020844e05091248d6d40')
//     console.log(q)

// let q=await productModel.deleteOne({title:'iphone17'})
//     console.log(q)

// let q=await productModel.deleteMany({title:'iphone17'})
//     console.log(q)

// let q=await productModel.findByIdAndDelete('6b0d04f90a487ba9446dc6ef')
//     console.log(q)

let q=await productModel.findByIdAndUpdate('6b0d020844e05091248d6d40',{price:92000})
    console.log(q)

})