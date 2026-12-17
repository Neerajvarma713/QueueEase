const {generateToken} = require('../utils/generateToken');
const {authenticateToken} = require('../middleware/authenticate');

const authenticationcontroller = (req, res) => {
    const {userId,role}=req.body;
    if(!userId || ! role){
        res.status(400).json({
            message:"UserId and role are required"
        });
        return;
    }
    try{
        const token = generateToken(userId,role);
        if(!token)  {
            res.status(500).json({
                message:"Token generation failed"
            });
            return;
        }
        const isAuthenticated = authenticateToken(token);
        if(isAuthenticated){
            res.status(200).json({
                message:"Token generated successfully",
                token:token
            });
            next();
        }
      
      }
      catch(err){
        res.status(500).json({
            message:"Token generation failed",
            error:err.message
        });
        return;
      } 

}
module.exports = {authenticationcontroller};