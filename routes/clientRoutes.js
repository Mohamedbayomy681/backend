
const express = require('express');
const { createClientProfileHandler } = require('../controller/ClientController.js');
const { requireAuth, requireCoach } = require('../controller/AuthController.js');

const router = express.Router();

// Only logged-in coaches can create client profiles
router.post('/', requireAuth, requireCoach, createClientProfileHandler);

module.exports = router;

