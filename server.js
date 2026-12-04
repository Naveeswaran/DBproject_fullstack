const express=require('express')
const morgan=require('morgan')
const cors=require('cors')
require('dotenv').config()
const helmet=require('helmet')
const globalerrors=require('./middlewares/globalcatches')
const connection=require('./config/db')
const limiter=require('./middlewares/ratelimit')
const app=express();
const port=process.env.PORT || 3000

let productrouter=require('./routes/productroutes')
let userrouter=require('./routes/userroutes')

app.use(express.json())
app.use(morgan('combined'))
app.use(cors())
app.use(helmet())
app.use(limiter)
app.use('/',productrouter)
app.use('/api',userrouter)
app.use(globalerrors)

app.get('/health',(req,res)=>{
res.json({msg:"server is active 🟢"})
})

app.listen(port,()=>{
  console.log(`server is running on ${port}`)
connection();
})

module.exports=limiter