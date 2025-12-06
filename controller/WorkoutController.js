
const {
  createWorkoutPlan,
  assignPlanToClient,
} = require('../models/WorkoutModel.js');

// POST /api/v1/workouts
function createWorkoutPlanHandler(req, res) {
  const { coachId, title, description, durationWeeks } = req.body;

  if (!coachId || !title || !description || !durationWeeks) {
    return res.status(400).json({ message: 'Missing or invalid fields' });
  }

  if (!req.user || req.user.userId !== coachId || req.user.role !== 'coach') {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  createWorkoutPlan(
    { coachId, title, description, durationWeeks },
    (err, planId) => {
      if (err) {
        console.error('Error creating workout plan:', err);
        return res.status(500).json({ message: 'Server error' });
      }

      return res.status(200).json({
        message: 'Workout plan created successfully',
        planId,
      });
    }
  );
}

// POST /api/v1/workouts/assign
function assignPlanHandler(req, res) {
  const { coachId, clientId, planId } = req.body;

  if (!coachId || !clientId || !planId) {
    return res.status(400).json({ message: 'Missing or invalid fields' });
  }

  if (!req.user || req.user.userId !== coachId || req.user.role !== 'coach') {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  assignPlanToClient({ clientId, planId }, (err, assignmentId) => {
    if (err) {
      console.error('Error assigning workout plan:', err);
      return res.status(500).json({ message: 'Server error' });
    }

    console.log(`Notification: Plan ${planId} assigned to client ${clientId}`);

    return res.status(200).json({
      message: 'Workout plan assigned successfully',
      assignmentId,
    });
  });
}

module.exports = {
  createWorkoutPlanHandler,
  assignPlanHandler,
};

