const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");
const bodyParser = require("body-parser");
const rateLimiter = require("express-rate-limit");
const { errorHandler } = require("./middleware/errorHandler");
const { responseHandler } = require("./middleware/responseHandler");
require("dotenv").config();
const userRoutes = require("./routes/user.routes");

const app = express();

// Middleware setup
app.use(helmet());
app.use(cors());
app.use(morgan("combined"));
app.use(bodyParser.json());

const limiter = rateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit each IP to 10 requests per windowMs
});

app.use(limiter);
app.use(responseHandler);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use("/users", userRoutes);
app.use(errorHandler);

module.exports = app;
