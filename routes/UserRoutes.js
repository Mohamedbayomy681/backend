
const express = require('express');
const {
  getUserProfile,
  updateUserProfile,
} = require('../controller/UserController.js');
const { requireAuth } = require('../controller/AuthController.js');

const router = express.Router();

router.get('/:id', requireAuth, getUserProfile);
router.put('/:id', requireAuth, updateUserProfile);

module.exports = router;
