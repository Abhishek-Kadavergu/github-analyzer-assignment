const profileService = require("../services/profileService");
const { validationResult } = require("express-validator");

const analyzeProfile = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { username } = req.params;
    const profile = await profileService.analyzeAndStoreProfile(username);
    res
      .status(201)
      .json({
        success: true,
        message: "Profile analyzed and stored successfully.",
        data: profile,
      });
  } catch (error) {
    next(error);
  }
};

const getAllProfiles = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      sortBy = "followers",
      order = "desc",
    } = req.query;
    const options = {
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      sortBy,
      order,
    };
    const { profiles, totalProfiles } =
      await profileService.getAllProfiles(options);
    res.json({
      success: true,
      data: profiles,
      pagination: {
        total: totalProfiles,
        page: options.page,
        limit: options.limit,
        totalPages: Math.ceil(totalProfiles / options.limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

const getProfile = async (req, res, next) => {
  try {
    const { username } = req.params;
    const profile = await profileService.getProfileByUsername(username);
    if (!profile) {
      return res
        .status(404)
        .json({ success: false, message: "Profile not found." });
    }
    res.json({ success: true, data: profile });
  } catch (error) {
    next(error);
  }
};

const deleteProfile = async (req, res, next) => {
  try {
    const { username } = req.params;
    const success = await profileService.deleteProfile(username);
    if (!success) {
      return res
        .status(404)
        .json({ success: false, message: "Profile not found." });
    }
    res.json({ success: true, message: "Profile deleted successfully." });
  } catch (error) {
    next(error);
  }
};

const reanalyzeProfile = async (req, res, next) => {
  try {
    const { username } = req.params;
    const profile = await profileService.analyzeAndStoreProfile(username);
    res.json({
      success: true,
      message: "Profile re-analyzed and updated successfully.",
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  analyzeProfile,
  getAllProfiles,
  getProfile,
  deleteProfile,
  reanalyzeProfile,
};
