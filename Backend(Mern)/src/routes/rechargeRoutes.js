const express = require('express');
const { createRecharge, getRecharges, getUserRecharges } = require('../controllers/rechargeController');

const router = express.Router();

router.post('/', createRecharge);
router.get('/', getRecharges);
router.get('/user/:userId', getUserRecharges);

module.exports = router;