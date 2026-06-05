const errorHandler = (err, req, res, next) => {
  console.error(err);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  const response = {
    success: false,
    message: message,
  };

  if (process.env.NODE_ENV !== "production") {
    response.error = {
      stack: err.stack,
      ...err,
    };
  }

  res.status(statusCode).json(response);
};

module.exports = errorHandler;
