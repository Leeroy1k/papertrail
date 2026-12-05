const express = require('express');
const controller = require('./overtime.controller');

const router = express.Router();

router.get('/', controller.listOvertime);
router.post('/', controller.startOvertime);

module.exports = router;