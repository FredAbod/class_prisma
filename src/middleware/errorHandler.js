function errorHandler(err, _req, res, _next) {
  console.error(err);
  if (err.code === "P2002") {
    return res.status(409).json({
      status: "error",
      message: "Conflict error: Duplicate entry detected.",
    });
  }
  return res.status(err.status || 500).json({
    status: "error",
    message: err.message || "Internal Server Error",
  });
}

module.exports = { errorHandler };
