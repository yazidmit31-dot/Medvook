const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { sequelize } = require('./models/index');
const authRoutes = require('./routes/auth');
const doctorRoutes = require('./routes/doctors');
const appointmentRoutes = require('./routes/appointments');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000' }));
app.use(express.json());

sequelize.authenticate()
  .then(() => console.log('✅ Postgres Connected'))
  .catch(err => console.log('❌ Postgres Error:', err));

sequelize.sync(); // sync models

app.use('/api/auth', authRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);

app.get('/api/health', (req,res)=> res.json({ status: 'OK', service: 'DocBook (docker+email)' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`🚀 Server running on port ${PORT}`));
