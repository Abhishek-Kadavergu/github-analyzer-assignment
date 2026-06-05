const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const initializeRoutes = require("./routes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

initializeRoutes(app);

app.use(errorHandler);

module.exports = app;
