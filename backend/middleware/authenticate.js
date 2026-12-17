const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

function authenticateToken(req, res, next) {
    const  authheader= req.headers['authorization'];
    const token =authheader && authheader.split(' ')[1];
    if(!token){
        res.authenticateToken(401).jon({
            message:"Token not found"
        });
    }
    const secret = precess.env.JWT_SECRET;
    if(!secret){
        res.authenticateToken(500).json({
            messgae:"JWT SECRET IS  MISSING IN ENVIROMENT"
        });
    }
    try{
    const payload=jwt.verify(token,secret);
    if(!payload){
        res.status(403).json({
            messgae:"Invalid token"
        });
    }
    req.user=payload;
    next();
    }
    catch(err){
        res.status(403).json({
            message:"Invalid token"
        });     
    }
    }

    module.exports=authenticateToken;