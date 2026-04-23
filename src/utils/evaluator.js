const evaluateBuild = (coveragePercent, bugCount, codeSmellCount) => {
  const reasons = [];
  let status = 'PASS';

  // Check for FAIL conditions
  if (coveragePercent < 70) {
    reasons.push('Coverage under 70%');
    status = 'FAIL';
  }

  if (bugCount > 10) {
    reasons.push('Bugs over 10');
    status = 'FAIL';
  }

  // If no FAIL, check for WARN
  if (status !== 'FAIL') {
    if (codeSmellCount > 20) {
      reasons.push('Too many code smells');
      status = 'WARN';
    }
  }

  return { status, reasons };
};

module.exports = {
  evaluateBuild,
};
