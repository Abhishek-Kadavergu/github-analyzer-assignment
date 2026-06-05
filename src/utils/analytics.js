const calculateProfileStrength = (followers) => {
  if (followers < 10) return "Weak";
  if (followers >= 10 && followers < 100) return "Moderate";
  if (followers >= 100 && followers < 1000) return "Strong";
  return "Influencer";
};

const calculateActivityScore = (public_repos, public_gists) => {
  return public_repos * 2 + public_gists * 3;
};

const calculatePopularityScore = (followers, public_repos) => {
  return followers / (public_repos + 1);
};

const calculateAccountAge = (createdAt) => {
  const createdDate = new Date(createdAt);
  const now = new Date();
  const ageInMs = now - createdDate;
  return Math.floor(ageInMs / (1000 * 60 * 60 * 24 * 365.25));
};

const calculateRepoFollowerRatio = (public_repos, followers) => {
  if (followers === 0) return public_repos;
  return public_repos / followers;
};

const calculateFollowersPerRepo = (followers, public_repos) => {
  if (public_repos === 0) return followers;
  return followers / public_repos;
};

module.exports = {
  calculateProfileStrength,
  calculateActivityScore,
  calculatePopularityScore,
  calculateAccountAge,
  calculateRepoFollowerRatio,
  calculateFollowersPerRepo,
};
