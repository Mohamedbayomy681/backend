
const { app } = require('./index.js');
const dbAccess = require('./models/db.js');

const db = dbAccess.db;
const PORT = 3000;

// Initialize database tables
db.serialize(() => {
  db.run(dbAccess.createUserTable, (err) => {
    if (err) console.log('Error creating USERS table:', err.message);
  });

  db.run(dbAccess.createClientTable, (err) => {
    if (err) console.log('Error creating CLIENTS table:', err.message);
  });

  db.run(dbAccess.createWorkoutPlanTable, (err) => {
    if (err) console.log('Error creating WORKOUT_PLANS table:', err.message);
  });

  db.run(dbAccess.createClientPlanTable, (err) => {
    if (err) console.log('Error creating CLIENT_PLANS table:', err.message);
  });

  db.run(dbAccess.createProgressLogTable, (err) => {
    if (err) console.log('Error creating PROGRESS_LOGS table:', err.message);
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
