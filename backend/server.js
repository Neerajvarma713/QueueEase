require("dotenv").config();


const express = require('express');
const app = express();
const pool= require('./db');
const userloginroute = require("./routes/userloginroute");
const ownerRequestRoute = require("./routes/ownerrequestroute");
const ownerRegistrationRoute = require("./routes/ownerregistration");

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get('/db-test',async (req,res)=>{
  try{
  const result= await pool.query('SELECT NOW()');
  res.json(
    {
      connected:true,
      time:result.rows[0].now
    }
  )
}
catch(err){
  res.status(500).json({
    connected:false,
    error:err.message
  });
}

})
app.get('/health',async (req,res)=>{
  try{
  const connectivityCheck=await pool.query('SELECT 1');
  if(connectivityCheck.rowCount===1){
    res.status(200).json({status:'healthy',database:'connected'});
  }
  else{
    res.status(500).json({status:'unhealthy'});
  }     


}catch(err){
  res.status(500).json({status:'unhealthy',error:err.message});
} 
})
app.use(express.json());
app.use('/users',userloginroute);
app.use('/', ownerRequestRoute);
app.use('/owners', ownerRegistrationRoute);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});