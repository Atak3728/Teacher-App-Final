const express = require('express');
const router = express.Router();
const financialController = require('../controllers/financialController');

router.get('/', financialController.getFinancials);
router.post('/advance', financialController.addAdvance);

module.exports = router;
