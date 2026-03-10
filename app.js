const express = require('express');

const app = express();

app.use(express.json());

const studentsRoutes = require('./routes/studentsRoutes');

app.use('/api', studentsRoutes);

app.listen(5000, () => {
    console.log('Server running on port 5000');
});