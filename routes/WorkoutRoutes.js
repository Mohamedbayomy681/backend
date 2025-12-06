
const express = require('express');
const {
  createWorkoutPlanHandler,
  assignPlanHandler,
} = require('../controller/WorkoutController.js');
const { requireAuth, requireCoach } = require('../controller/AuthController.js');

const router = express.Router();

// Create workout plan
router.post('/', requireAuth, requireCoach, createWorkoutPlanHandler);

// Assign plan to client
router.post('/assign', requireAuth, requireCoach, assignPlanHandler);

module.exports = router;

