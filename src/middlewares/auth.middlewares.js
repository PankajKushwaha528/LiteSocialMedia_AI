const jwt = require('jsonwebtoken')
const userModel = require('../models/user.model')
async function authMiddlewares (req,res ,next){

    const {token} = req.cookies;

    if(!token){
        return res.status(401).json({
            message:"Unauthorized access"
        })
    }
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const user = userModel.findOne({
            _id:decoded.id
        })

        req.user = user 
        
        next();
    }catch(err){
        return res.status(401).json({
            message:"Invalid token "
        })
    }
}