

const { createClientProfile } = require('../models/ClientModel.js');

// POST /api/v1/clients
function createClientProfileHandler(req, res) {
  const { coachId, firstName, lastName, age, goal } = req.body;

  if (!coachId || !firstName || !lastName || !goal) {
    return res.status(400).json({ message: 'Missing or invalid fields' });
  }

  // Ensure the logged-in user is this coach and is a coach
  if (!req.user || req.user.userId !== coachId || req.user.role !== 'coach') {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  createClientProfile(
    { coachId, firstName, lastName, age, goal },
    (err, clientId) => {
      if (err) {
        console.error('Error creating client profile:', err);
        return res.status(500).json({ message: 'Server error' });
      }

      return res.status(200).json({
        message: 'Client profile created successfully',
        clientId,
      });
    }
  );
}

module.exports = { createClientProfileHandler };
