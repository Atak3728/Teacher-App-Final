const express = require('express');
const path = require('path');
const sequelize = require('./database');
const courseRoutes = require('./routes/courses');
const studentRoutes = require('./routes/students');
const financialRoutes = require('./routes/financials');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, '../public')));

// API Routes
app.use('/api/courses', courseRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/financials', financialRoutes);

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
});
