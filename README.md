# Redis-Based Fixed Window Rate Limiter (Express.js)

This project demonstrates a **Redis-backed fixed window rate limiter** implemented using **Node.js + Express** without any external rate-limiting libraries.

The rate limiter restricts:

- **3 requests**
- **per IP**
- **per route**
- **within 10 seconds**

Redis is used as the counter store and is run via **Docker**.

---

## Tech Stack

- Node.js
- Express.js
- Redis
- Docker

---

## Prerequisites

Make sure you have the following installed:

- Node.js
- Docker
- npm

---

## Project Structure

server.js  
rateLimiter.js  
package.json  
README.md

---

## Step 1: Start Redis Using Docker

Run Redis in a Docker container:

```bash
docker run -d \
  --name redis-rate-limiter \
  -p 6379:6379 \
  redis
```

## Step 2: Install Dependencies 

Run Redis in a Docker container:

```bash
npm install
```

## Step 3: Start the server

```bash
node server.js
```

## Step 4: Test the Rate Limiter

```bash
http://localhost:3000/order
```

- First 3 requests → Success
- 4th request →  Blocked

---

### How the Rate Limiter Works

- Redis key format:

    ```bash
    rate_limit:<IP>:<ROUTE>
    ```

- On each request:
  - INCR increments the counter
  - EXPIRE sets TTL on first request
  - If count > maxRequests → block request


### Auther

 Kunal agrwal