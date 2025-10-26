const logger = require("./logger");

const catchHandler = (res) => (error) => {
    logger.error('Error occurred:', error);
    const errorMessage = error.message || 'Internal Server Error';
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ message: errorMessage });
};

module.exports = catchHandler;