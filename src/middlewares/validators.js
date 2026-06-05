const { param, query } = require("express-validator");

const usernameValidation = [
  param("username").isString().notEmpty().withMessage("Username is required."),
];

const paginationValidation = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer."),
  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be between 1 and 100."),
  query("sortBy")
    .optional()
    .isString()
    .isIn(["followers", "public_repos", "created_at"])
    .withMessage("Invalid sortBy value."),
  query("order")
    .optional()
    .isString()
    .isIn(["asc", "desc"])
    .withMessage("Invalid order value."),
];

module.exports = {
  usernameValidation,
  paginationValidation,
};
