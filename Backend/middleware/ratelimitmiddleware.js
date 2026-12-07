
const rateLimit = require("express-rate-limit");

const ratelimitmiddleware = rateLimit({
    windowMs: 1*60*1000,
    limit:5,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    },

    
    standardHeaders: true,
    legacyHeaders: false
});

module.exports = ratelimitmiddleware;
