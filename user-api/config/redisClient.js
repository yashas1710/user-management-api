import {createClient } from "redis";
import logger from "../utils/logger.js";
const client = createClient();
client.on("error", err => logger.error("Redis", err));
await client.connect(); 

export default client;