const rateLimiter = (redisClient, maxRequests, windowSeconds) => {
    return async (req, res, next) => {
        const ip = req.ip;
        const route = req.route.path;
        const key = `rate_limit:${ip}:${route}`;

        try {
            const count = await redisClient.incr(key);

            if (count === 1) {
                await redisClient.expire(key, windowSeconds);
            }

            if (count > maxRequests) {
                return res.status(429).json({
                    error: "Too many requests. Please try again later."
                });
            }

            next();
        } catch (err) {
            console.error("Rate limiter error:", err);
            res.status(500).json({ error: "Internal server error" });
        }
    };
};

module.exports = rateLimiter;
