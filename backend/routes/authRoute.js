const express = require('express');
const router = express.Router();

const {authenticationcontroller} = require('../controllers/authenticationcontroller');
router.post('/generate-token',authenticationcontroller); 

module.exports = router;