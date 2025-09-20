const redis = require("redis");
const {
  REDIS_HOST,
  REDIS_PASSWORD,
  REDIS_PORT,
  REDIS_USERNAME,
} = require("./environment");
const logger = require("../utils/logger");

const client = redis.createClient({
  username: REDIS_USERNAME,
  password: REDIS_PASSWORD,
  socket: {
    host: REDIS_HOST,
    port: REDIS_PORT,
  },
});

client.on("error", (err) => {
  logger.error("Redis connection error:", err);
});

client.on("connect", () => {
  logger.info("Redis connected successfully");
});

async function connectRedis() {
  try {
    await client.connect();
  } catch (error) {
    logger.error("Failed to connect to Redis:", error);
    process.exit(1);
  }
}

module.exports = { redisClient: client, connectRedis };
