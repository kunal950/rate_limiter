const express = require("express");
const redis = require("redis");
const rateLimiter = require("./rateLimiter");

const app = express();

const redisClient = redis.createClient({
    url: "redis://127.0.0.1:6379"
});

redisClient.connect().then(() => {
    console.log("Connected to Redis");
}).catch(()=>{
    console.log("Connection Fail to Redis");
})

const limiter = rateLimiter(redisClient, 3, 10);

app.get("/order", limiter, (req, res) => {
    res.json({ message: "Order placed successfully" });
});

app.get("/health", (req, res) => {
    res.send("OK");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
