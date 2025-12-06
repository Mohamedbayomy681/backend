
const { db } = require('./db.js');

// Create a new user (coach or client)
function createUser(userData, callback) {
  const { role, firstName, lastName, email, passwordHash, passwordSalt } = userData;

  const sql = `
    INSERT INTO USERS (ROLE, FIRST_NAME, LAST_NAME, EMAIL, PASSWORD_HASH, PASSWORD_SALT)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.run(sql, [role, firstName, lastName, email, passwordHash, passwordSalt], function (err) {
    if (err) {
      return callback(err);
    }
    callback(null, this.lastID);
  });
}

// Find by email (for login)
function findUserByEmail(email, callback) {
  const sql = `SELECT * FROM USERS WHERE EMAIL = ?`;
  db.get(sql, [email], (err, row) => {
    if (err) return callback(err);
    callback(null, row);
  });
}

// Find by ID (for profile)
function findUserById(id, callback) {
  const sql = `SELECT ID, ROLE, FIRST_NAME, LAST_NAME, EMAIL, PHONE FROM USERS WHERE ID = ?`;
  db.get(sql, [id], (err, row) => {
    if (err) return callback(err);
    callback(null, row);
  });
}

// Update profile
function updateUser(id, updateData, callback) {
  const { firstName, lastName, phone } = updateData;

  const sql = `
    UPDATE USERS
    SET FIRST_NAME = ?, LAST_NAME = ?, PHONE = ?
    WHERE ID = ?
  `;

  db.run(sql, [firstName, lastName, phone, id], function (err) {
    if (err) return callback(err);
    callback(null, this.changes); // number of rows updated
  });
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  updateUser,
};

