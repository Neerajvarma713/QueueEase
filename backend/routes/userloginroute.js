const express = require('express');
const router = express.Router();

const { User, Login } = require('../controllers/usercontroller');

router.post('/register', User);
router.post('/login', Login);

module.exports = router;