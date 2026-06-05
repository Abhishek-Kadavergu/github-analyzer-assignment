const express = require("express");
const router = express.Router();
const statsController = require("../controllers/statsController");

router.get("/top-followed", statsController.getTopFollowed);
router.get("/top-repositories", statsController.getTopRepositories);
router.get("/strong-profiles", statsController.getStrongProfiles);
router.get("/summary", statsController.getSummary);

module.exports = router;
