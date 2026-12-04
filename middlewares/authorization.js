let accessroles=(...roles)=>(req,res,next)=>{
    if(!roles.includes(req.user.role))
    {
        return res.json({msg:"Access denied"})
    }
    next()
}

module.exports=accessroles