const express = require('express');
const router = express.Router();
const buildController = require('../controllers/buildController');
const validateBuild = require('../middleware/validateBuild');

// POST /builds - Create a new build
router.post('/builds', validateBuild, buildController.createBuild);

// GET /builds/:id/status - Get build status by ID
router.get('/builds/:id/status', buildController.getBuildStatus);

// GET /builds - Get builds by repository with pagination
router.get('/builds', buildController.getBuilds);

// GET /health - Health check
router.get('/health', buildController.getHealth);

module.exports = router;
