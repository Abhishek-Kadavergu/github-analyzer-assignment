const profileRoutes = require("./profileRoutes");
const statsRoutes = require("./statsRoutes");

const initializeRoutes = (app) => {
  app.use("/api/profiles", profileRoutes);
  app.use("/api/stats", statsRoutes);
};

module.exports = initializeRoutes;
