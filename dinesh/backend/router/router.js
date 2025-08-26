const express = require('express');
const router = express.Router();
const { createUser, getAllUser } = require('../controller/users');

router.get('/allUser', getAllUser)
router.post('/register', createUser)
router.post('/login', createUser)

module.exports = router