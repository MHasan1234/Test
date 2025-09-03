const express = require('express');

const { getText, createText}= require('../controllers/messageController');

const router = express.Router();

router.get('/get-text', getText);
router.post('/create-text', createText);


module.exports = router;
