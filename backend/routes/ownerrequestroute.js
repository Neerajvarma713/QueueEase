const express = require('express');
const router = express.Router();
const { OwnerRequest } = require('../controllers/ownerrequestcontroller');
const authenticate = require('../middleware/authenticate');

router.post('/ownerrequest', authenticate, OwnerRequest);

module.exports = router;