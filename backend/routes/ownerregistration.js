const express = require('express');
const router = express.Router();

const { Owner } = require('../controllers/ownercontroller');

router.post('/register', Owner);

module.exports = router;