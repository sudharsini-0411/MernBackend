const express = require('express');
const { createUser, getUsers, getUserById, updateBalance } = require('../controllers/userController');

const router = express.Router();

router.post('/', createUser);
router.get('/', getUsers);
router.get('/:id', getUserById);
router.patch('/:id/balance', updateBalance);

module.exports = router;