
const { db } = require('./db.js');

function createWorkoutPlan(data, callback) {
  const { coachId, title, description, durationWeeks } = data;

  const sql = `
    INSERT INTO WORKOUT_PLANS (COACH_ID, TITLE, DESCRIPTION, DURATION_WEEKS)
    VALUES (?, ?, ?, ?)
  `;

  db.run(sql, [coachId, title, description, durationWeeks], function (err) {
    if (err) return callback(err);
    callback(null, this.lastID);
  });
}

function assignPlanToClient(data, callback) {
  const { clientId, planId } = data;

  const sql = `
    INSERT INTO CLIENT_PLANS (CLIENT_ID, PLAN_ID)
    VALUES (?, ?)
  `;

  db.run(sql, [clientId, planId], function (err) {
    if (err) return callback(err);
    callback(null, this.lastID);
  });
}

module.exports = {
  createWorkoutPlan,
  assignPlanToClient,
};
