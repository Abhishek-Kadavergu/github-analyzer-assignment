const axios = require("axios");
const profileModel = require("../models/profileModel");
const analytics = require("../utils/analytics");

const analyzeAndStoreProfile = async (username) => {
  const githubResponse = await axios.get(
    `https://api.github.com/users/${username}`,
  );
  const githubData = githubResponse.data;

  const accountAgeYears = analytics.calculateAccountAge(githubData.created_at);
  const profileStrength = analytics.calculateProfileStrength(
    githubData.followers,
  );
  const activityScore = analytics.calculateActivityScore(
    githubData.public_repos,
    githubData.public_gists,
  );
  const popularityScore = analytics.calculatePopularityScore(
    githubData.followers,
    githubData.public_repos,
  );
  const repoFollowerRatio = analytics.calculateRepoFollowerRatio(
    githubData.public_repos,
    githubData.followers,
  );
  const followersPerRepo = analytics.calculateFollowersPerRepo(
    githubData.followers,
    githubData.public_repos,
  );

  const profileData = {
    username: githubData.login,
    name: githubData.name,
    bio: githubData.bio,
    avatar_url: githubData.avatar_url,
    profile_url: githubData.html_url,
    company: githubData.company,
    location: githubData.location,
    blog: githubData.blog,
    twitter_username: githubData.twitter_username,
    public_repos: githubData.public_repos,
    public_gists: githubData.public_gists,
    followers: githubData.followers,
    following: githubData.following,
    account_created_at: new Date(githubData.created_at),
    account_age_years: accountAgeYears,
    repo_follower_ratio: repoFollowerRatio,
    followers_per_repo: followersPerRepo,
    activity_score: activityScore,
    popularity_score: popularityScore,
    profile_strength: profileStrength,
    last_analyzed_at: new Date(),
  };

  const existingProfile = await profileModel.findProfileByUsername(username);

  if (existingProfile) {
    return profileModel.updateProfile(username, profileData);
  } else {
    return profileModel.createProfile(profileData);
  }
};

const getAllProfiles = async (options) => {
  const profiles = await profileModel.findAllProfiles(options);
  const totalProfiles = await profileModel.countAllProfiles();
  return { profiles, totalProfiles };
};

const getProfileByUsername = async (username) => {
  return profileModel.findProfileByUsername(username);
};

const deleteProfile = async (username) => {
  return profileModel.deleteProfileByUsername(username);
};

const getTopFollowed = async () => {
  return profileModel.findTopFollowed();
};

const getTopRepositories = async () => {
  return profileModel.findTopRepositories();
};

const getStrongProfiles = async () => {
  return profileModel.findStrongProfiles();
};

const getStatsSummary = async () => {
  return profileModel.getSummary();
};

module.exports = {
  analyzeAndStoreProfile,
  getAllProfiles,
  getProfileByUsername,
  deleteProfile,
  getTopFollowed,
  getTopRepositories,
  getStrongProfiles,
  getStatsSummary,
};
