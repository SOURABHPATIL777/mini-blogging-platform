const express = require('express');
const aiController = require('../controllers/aiController');

const router = express.Router();

router.post('/query', aiController.query);

module.exports = router;
