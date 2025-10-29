import express from "express";
import morgan from "morgan";

import userRoutes from "./user-api/routes/userRoutes.js";
import { errorHandler } from "./user-api/middlewares/errorHandler.js";
import logger from "./user-api/utils/logger.js";

const app = express();

app.use(express.json()); 

app.use(morgan("combined", { stream: { write: (msg) => logger.info(msg.trim()) } }));
app.use("/api/users", userRoutes);

app.use((req, res) => res.status(404).json({ status: "fail", message: "Route not found" }));

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => logger.info(`Server running on ${PORT}`));
