import mongoose from "mongoose";
import { logger } from "../pkg/log/logger.js";
import dns from "node:dns/promises";
import config from "../lib/config/config.js";
dns.setServers(["1.1.1.1", "1.0.0.1"]);

const dbConnection = async () => {
  try {
    await mongoose.connect(config.mongoose.uri);
    logger.info("DB connected");
  } catch (err) {
    logger.error(err.message);
    throw new Error("fail to connect database");
  }
};

export default dbConnection;
