const validateBuild = (req, res, next) => {
  const { repository, coverage_percent, bug_count, code_smell_count } = req.body;

  // Check required fields
  if (!repository) {
    return res.status(400).json({
      error: 'Validation failed',
      details: 'repository is required',
    });
  }

  if (typeof repository !== 'string') {
    return res.status(400).json({
      error: 'Validation failed',
      details: 'repository must be a string',
    });
  }

  if (coverage_percent === undefined || coverage_percent === null) {
    return res.status(400).json({
      error: 'Validation failed',
      details: 'coverage_percent is required',
    });
  }

  if (typeof coverage_percent !== 'number' || coverage_percent < 0 || coverage_percent > 100) {
    return res.status(400).json({
      error: 'Validation failed',
      details: 'coverage_percent must be a number between 0 and 100',
    });
  }

  if (bug_count === undefined || bug_count === null) {
    return res.status(400).json({
      error: 'Validation failed',
      details: 'bug_count is required',
    });
  }

  if (!Number.isInteger(bug_count) || bug_count < 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: 'bug_count must be an integer >= 0',
    });
  }

  if (code_smell_count === undefined || code_smell_count === null) {
    return res.status(400).json({
      error: 'Validation failed',
      details: 'code_smell_count is required',
    });
  }

  if (!Number.isInteger(code_smell_count) || code_smell_count < 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: 'code_smell_count must be an integer >= 0',
    });
  }

  next();
};

module.exports = validateBuild;
