const mongoose=require('mongoose')
let productSchema=new mongoose.Schema({
  title:{type:String,required:true},
  price:{type:Number,required:true},
  image:{type:String,required:true}
},{timestamps:true})

let productModel=mongoose.model('products',productSchema)


