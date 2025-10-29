import logger from "../utils/logger.js";
export const errorHandler = (err, req, res, next) => {
    logger.error(err.message);
    res.status(err.statusCode || 500).json({status:"error", message: rr.message || "Internal Server Error"});
    
};