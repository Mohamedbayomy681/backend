
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const authRouter = require('./routes/AuthRoutes.js');
const userRouter = require('./routes/UserRoutes.js');
const clientRouter = require('./routes/clientRoutes.js');
const workoutRouter = require('./routes/WorkoutRoutes.js');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/clients', clientRouter);
app.use('/api/v1/workouts', workoutRouter);

module.exports = { app };

