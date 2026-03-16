const { UserRepository } = require("../../repositories/UserRepository");
const { getGoogleUserProfile } = require("../../infra/google/googleOAuthClient");

const userRepo = new UserRepository();

async function handleGoogleCallback(code) {
  if (!code) {
    throw Object.assign(new Error("Missing authorization code"), {
      statusCode: 400,
    });
  }

  const profile = await getGoogleUserProfile(code);

  if (!profile.email) {
    throw Object.assign(new Error("Google account has no email"), {
      statusCode: 400,
    });
  }

  // Prefer google_id; fall back to email matching if desired later.
  const user = await userRepo.upsertGoogleUser({
    googleId: profile.googleId,
    fullName: profile.fullName,
    email: profile.email,
  });

  return user;
}

module.exports = { handleGoogleCallback };

