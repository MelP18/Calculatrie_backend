const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth.routes'));
router.use('/home', require('./home.routes'));
router.use('/', require('./meta.routes'));

module.exports = router;
