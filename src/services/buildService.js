const Build = require('../models/buildModel');
const { generateBuildId } = require('../utils/idGenerator');
const { evaluateBuild } = require('../utils/evaluator');

const createBuild = async (buildData) => {
  const buildId = generateBuildId();
  const { status, reasons } = evaluateBuild(
    buildData.coverage_percent,
    buildData.bug_count,
    buildData.code_smell_count
  );

  const newBuild = new Build({
    id: buildId,
    repository: buildData.repository,
    coverage_percent: buildData.coverage_percent,
    bug_count: buildData.bug_count,
    code_smell_count: buildData.code_smell_count,
    status,
    reasons,
  });

  await newBuild.save();
  return newBuild;
};

const getBuildById = async (buildId) => {
  const build = await Build.findOne({ id: buildId });
  return build;
};

const getBuildsByRepository = async (repository, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const builds = await Build.find({ repository })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Build.countDocuments({ repository });

  return {
    builds,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

module.exports = {
  createBuild,
  getBuildById,
  getBuildsByRepository,
};
