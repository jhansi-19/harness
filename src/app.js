const express = require('express');
const buildRoutes = require('./routes/buildRoutes');
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/', buildRoutes);

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

module.exports = app;
