
const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.auth = (req,res,next) => {
    try{
        const token = req.body.token 
                        || req.cookies.token 
                        || req.header("Authorization").replace("Bearer ", "");
        if(!token){
            req.user = {role:'guest', id:null};
            return next();
        }

        try{
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            console.log("Auth Paylaod", decode);
            req.user = {...decode, role:'user'};
            next();
        }
        catch(error){
            console.log(error);
            return res.status(401).json({
                success:false,
                error:error.message,
                message:"Invalid Token"
            })
        }
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            error:error.message,
            message:"Internal Server Error"
        })
    }
}

exports.requireRegistration = (req,res,next) => {
    if(req.user.role === 'guest'){
        return res.status(403).json({
            success:false,
            message:"Please createn an Account"
        })
    }
    next();
}