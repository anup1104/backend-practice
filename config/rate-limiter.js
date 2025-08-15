const rateLimit = require("express-rate-limit");

exports.limiter = rateLimit({
	windowMs: 0.5 * 60 * 1000,
	max: 10, // limit each IP to 100 requests per windowMs
	message: "Too many requests from this IP, please try again later.",
	standardHeaders: true,
	legacyHeaders: false,
});
