
const { findUserById, updateUser } = require('../models/UserModel.js');

// GET /api/v1/users/:id
function getUserProfile(req, res) {
  const requestedId = parseInt(req.params.id, 10);

  if (req.user.userId !== requestedId) {
    return res.status(401).json({ message: 'Unauthorized access' });
  }

  findUserById(requestedId, (err, user) => {
    if (err) {
      console.error('Error finding user by ID:', err);
      return res.status(500).json({ message: 'Server error' });
    }

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({
      id: user.ID,
      role: user.ROLE,
      firstName: user.FIRST_NAME,
      lastName: user.LAST_NAME,
      email: user.EMAIL,
      phone: user.PHONE || null,
    });
  });
}

// PUT /api/v1/users/:id
function updateUserProfile(req, res) {
  const requestedId = parseInt(req.params.id, 10);

  if (req.user.userId !== requestedId) {
    return res.status(401).json({ message: 'Unauthorized access' });
  }

  const { firstName, lastName, phone } = req.body;

  if (!firstName || !lastName) {
    return res.status(400).json({ message: 'Invalid fields' });
  }

  updateUser(
    requestedId,
    { firstName, lastName, phone },
    (err, changes) => {
      if (err) {
        console.error('Error updating user:', err);
        return res.status(500).json({ message: 'Server error' });
      }

      if (!changes) {
        return res.status(404).json({ message: 'User not found' });
      }

      return res.status(200).json({
        message: 'User updated successfully',
      });
    }
  );
}

module.exports = {
  getUserProfile,
  updateUserProfile,
};
