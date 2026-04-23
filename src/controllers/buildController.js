const buildService = require('../services/buildService');

const createBuild = async (req, res, next) => {
  try {
    const buildData = {
      repository: req.body.repository,
      coverage_percent: req.body.coverage_percent,
      bug_count: req.body.bug_count,
      code_smell_count: req.body.code_smell_count,
    };

    const newBuild = await buildService.createBuild(buildData);

    res.status(201).json({
      id: newBuild.id,
      status: newBuild.status,
      reasons: newBuild.reasons,
    });
  } catch (error) {
    next(error);
  }
};

const getBuildStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const build = await buildService.getBuildById(id);

    if (!build) {
      return res.status(404).json({
        error: 'Not found',
        message: `Build with ID ${id} not found`,
      });
    }

    res.status(200).json({
      id: build.id,
      status: build.status,
      reasons: build.reasons,
    });
  } catch (error) {
    next(error);
  }
};

const getBuilds = async (req, res, next) => {
  try {
    const { repository, page = 1, limit = 10 } = req.query;

    if (!repository) {
      return res.status(400).json({
        error: 'Validation failed',
        details: 'repository query parameter is required',
      });
    }

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);

    if (isNaN(pageNum) || pageNum < 1) {
      return res.status(400).json({
        error: 'Validation failed',
        details: 'page must be a positive integer',
      });
    }

    if (isNaN(limitNum) || limitNum < 1) {
      return res.status(400).json({
        error: 'Validation failed',
        details: 'limit must be a positive integer',
      });
    }

    const result = await buildService.getBuildsByRepository(repository, pageNum, limitNum);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const getHealth = async (req, res) => {
  res.status(200).json({
    status: 'ok',
  });
};

module.exports = {
  createBuild,
  getBuildStatus,
  getBuilds,
  getHealth,
};
