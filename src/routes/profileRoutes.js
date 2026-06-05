const express = require("express");
const router = express.Router();
const profileController = require("../controllers/profileController");
const {
  usernameValidation,
  paginationValidation,
} = require("../middlewares/validators");

router.post(
  "/analyze/:username",
  usernameValidation,
  profileController.analyzeProfile,
);
router.get("/", paginationValidation, profileController.getAllProfiles);
router.get("/:username", usernameValidation, profileController.getProfile);
router.delete(
  "/:username",
  usernameValidation,
  profileController.deleteProfile,
);
router.put(
  "/reanalyze/:username",
  usernameValidation,
  profileController.reanalyzeProfile,
);

module.exports = router;
