require("dotenv").config();

module.exports = {
  MONGO_URI: process.env.MONGO_URI || "mongodb://localhost:27017/recruitment",
  REDIS_PORT: process.env.REDIS_PORT || "1234",
  REDIS_PASSWORD: process.env.REDIS_PASSWORD || "examplepassword",
  REDIS_HOST: process.env.REDIS_HOST || "redis://localhost:6379",
  REDIS_USERNAME: process.env.REDIS_USERNAME || "username",
  JWT_SECRET: process.env.JWT_SECRET || "your_jwt_secret",
  PORT: process.env.PORT || 3000,
};
