
const { db } = require('./db.js');

function createClientProfile(data, callback) {
  const { coachId, firstName, lastName, age, goal } = data;

  const sql = `
    INSERT INTO CLIENTS (COACH_ID, FIRST_NAME, LAST_NAME, AGE, GOAL)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.run(sql, [coachId, firstName, lastName, age, goal], function (err) {
    if (err) return callback(err);
    callback(null, this.lastID);
  });
}

module.exports = {
  createClientProfile,
};
