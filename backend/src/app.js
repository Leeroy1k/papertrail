const express = require('express');
const overtimeRoutes = require('./modules/overtime/overtime.routes');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', app: 'Papertrail' });
});

app.use('/api/overtime', overtimeRoutes);

module.exports = app;