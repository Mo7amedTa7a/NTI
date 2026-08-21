const errorMiddleware = (err, req, res) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  switch (err.name) {
    case "ValidationError":
      statusCode = 400;
      message = Object.values(err.errors)
        .map((error) => error.message)
        .join(", ");
      break;

    case "CastError":
      statusCode = 400;
      message = "Invalid ID";
      break;
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorMiddleware;