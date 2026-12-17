const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

function authenticateToken(req, res, next) {
    const  authheader= req.headers['authorization'];
    if(!authheader){
        res.status(401).json({
            message:"Authorization header is missing"});
            return;
        };
    const headers=authheader.split(' ');
    if(headers.length!==2 || headers[0]!=='Bearer'){
        res.status(401).json({
            message:"Invalid authorization header format"  });
        return;
        }
    const token =authheader && authheader.split(' ')[1];
    if(!token){
        res.status(401).json({
            message:"Token not found"
        });
        return;
    }
    const secret = process.env.JWT_SECRET;
    if(!secret){
        res.status(500).json({
            message:"JWT SECRET IS  MISSING IN ENVIROMENT"
        });
        return;
    }
    try{
    const payload=jwt.verify(token,secret);
    req.user=payload;
    next();
    }
    catch(err){
        res.status(401).json({
            message:"Invalid token"
        })   
        return; 
    }
    }

    module.exports=authenticateToken;