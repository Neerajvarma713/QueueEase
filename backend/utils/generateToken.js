
const dotenv = require("dotenv");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken")
dotenv.config(
    {
        path:path.resolve(__dirname,"../.env")
    }
);
const generateToken=(id,role)=>{
    const payload={
        id,
        role
    };
    const secret=process.env.JWT_SECRET;
    if(!secret){
        throw new  Error("JWR SECRET US MISSING in env");
    }
    const options={
        expiresIn:'24h'
    };
    return jsonwebtoken.sign(payload,secret,options);
    
}
module.exports=generateToken;