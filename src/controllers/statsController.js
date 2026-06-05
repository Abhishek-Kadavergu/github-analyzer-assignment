const profileService = require("../services/profileService");

const getTopFollowed = async (req, res, next) => {
  try {
    const profiles = await profileService.getTopFollowed();
    res.json({ success: true, data: profiles });
  } catch (error) {
    next(error);
  }
};

const getTopRepositories = async (req, res, next) => {
  try {
    const profiles = await profileService.getTopRepositories();
    res.json({ success: true, data: profiles });
  } catch (error) {
    next(error);
  }
};

const getStrongProfiles = async (req, res, next) => {
  try {
    const profiles = await profileService.getStrongProfiles();
    res.json({ success: true, data: profiles });
  } catch (error) {
    next(error);
  }
};

const getSummary = async (req, res, next) => {
  try {
    const summary = await profileService.getStatsSummary();
    res.json({ success: true, data: summary });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTopFollowed,
  getTopRepositories,
  getStrongProfiles,
  getSummary,
};
