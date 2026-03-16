const { StudentProfileRepository } = require("../../repositories/StudentProfileRepository");
const {
  calculateProfileCompleteness,
  validateProfileInput,
} = require("./profileCompleteness");

const repo = new StudentProfileRepository();

async function createProfile(userId, input) {
  const validated = validateProfileInput(input);
  const completenessScore = calculateProfileCompleteness(validated);
  const profile = await repo.createProfile(userId, {
    ...validated,
    completenessScore,
  });
  return profile;
}

async function getProfile(userId) {
  const existing = await repo.findByUserId(userId);
  if (!existing) {
    return null;
  }
  return existing;
}

async function updateProfile(userId, input) {
  const validated = validateProfileInput(input);
  const completenessScore = calculateProfileCompleteness(validated);
  const updated = await repo.updateProfile(userId, {
    ...validated,
    completenessScore,
  });
  return updated;
}

module.exports = {
  createProfile,
  getProfile,
  updateProfile,
};

