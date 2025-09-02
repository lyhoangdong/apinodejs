const express = require("express");
const cors = require("cors");
require("dotenv").config();
const sequelize = require("./config/db");
const userRoutes = require("./modules/user/user.routes");
const logger = require("./middleware/logger.middleware");
const errorHandler = require("./middleware/error.middleware");

const app = express();
app.use(cors());
app.use(express.json());
app.use(logger);

app.use("/api/users", userRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
sequelize
  .sync({ alter: true })
  .then(() => app.listen(PORT, () => console.log(`Server running ${PORT}`)));
