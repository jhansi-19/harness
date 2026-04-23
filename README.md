# CI Quality Gate Service

REST API that evaluates build quality and returns PASS, WARN, or FAIL with reasons.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Make sure MongoDB is running on localhost:27017

# 3. Start the API
npm run dev
```

The API will be at `http://localhost:3000`

## Testing with Postman

Import these requests into Postman.

### 1. Health Check
- **Method:** GET
- **URL:** `http://localhost:3000/health`
- **Headers:** None
- **Body:** None

Expected Response (200):
```json
{
  "status": "ok"
}
```

### 2. Create PASS Build
- **Method:** POST
- **URL:** `http://localhost:3000/builds`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "repository": "acme/api",
  "coverage_percent": 92,
  "bug_count": 2,
  "code_smell_count": 8
}
```

Expected Response (201):
```json
{
  "id": "bld_xxxxx",
  "status": "PASS",
  "reasons": []
}
```

### 3. Create FAIL Build (Low Coverage)
- **Method:** POST
- **URL:** `http://localhost:3000/builds`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "repository": "acme/api",
  "coverage_percent": 60,
  "bug_count": 3,
  "code_smell_count": 10
}
```

Expected Response (201):
```json
{
  "id": "bld_xxxxx",
  "status": "FAIL",
  "reasons": ["Coverage under 70%"]
}
```

### 4. Create FAIL Build (Multiple Failures)
- **Method:** POST
- **URL:** `http://localhost:3000/builds`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "repository": "acme/api",
  "coverage_percent": 60,
  "bug_count": 15,
  "code_smell_count": 10
}
```

Expected Response (201):
```json
{
  "id": "bld_xxxxx",
  "status": "FAIL",
  "reasons": ["Coverage under 70%", "Bugs over 10"]
}
```

### 5. Create WARN Build (Too Many Code Smells)
- **Method:** POST
- **URL:** `http://localhost:3000/builds`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "repository": "acme/api",
  "coverage_percent": 78,
  "bug_count": 4,
  "code_smell_count": 25
}
```

Expected Response (201):
```json
{
  "id": "bld_xxxxx",
  "status": "WARN",
  "reasons": ["Too many code smells"]
}
```

### 6. Get Build Status
- **Method:** GET
- **URL:** `http://localhost:3000/builds/bld_xxxxx/status` (replace bld_xxxxx with actual ID from step 2)
- **Headers:** None
- **Body:** None

Expected Response (200):
```json
{
  "id": "bld_xxxxx",
  "status": "PASS",
  "reasons": []
}
```

### 7. List Builds by Repository
- **Method:** GET
- **URL:** `http://localhost:3000/builds?repository=acme/api&page=1&limit=10`
- **Headers:** None
- **Body:** None

Expected Response (200):
```json
{
  "builds": [
    {
      "id": "bld_xxxxx",
      "repository": "acme/api",
      "coverage_percent": 92,
      "bug_count": 2,
      "code_smell_count": 8,
      "status": "PASS",
      "reasons": [],
      "createdAt": "2026-04-23T...",
      "updatedAt": "2026-04-23T..."
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  }
}
```

## MongoDB Setup

Make sure MongoDB is running before starting the API.

**Start MongoDB:**
- **Windows:** `net start MongoDB` (if installed as service)
- **macOS:** `brew services start mongodb-community`
- **Linux:** `sudo systemctl start mongod`
- **Or use Docker:** `docker run -d --name mongodb -p 27017:27017 mongo:latest`

**Verify it's running:**
```bash
mongosh
```

If it connects, you're good. Type `exit` to quit.

## Environment Variables

Create `.env` file:
```
MONGO_URI=mongodb://localhost:27017/ci-quality-gate
PORT=3000
NODE_ENV=development
```

Or copy from `.env.example` and edit if needed.

## Project Structure

```
src/
├── server.js               # App startup
├── app.js                  # Express setup
├── config/db.js            # MongoDB connection
├── routes/buildRoutes.js   # API routes
├── controllers/            # Request handlers
├── services/               # Business logic
├── models/                 # Mongoose schemas
├── middleware/             # Validation & error handling
└── utils/                  # Helper functions
```

## Troubleshooting

**MongoDB won't connect?**
- Make sure MongoDB is running: `mongosh` should connect
- Check `MONGO_URI` in `.env` file

**Port 3000 in use?**
- Change `PORT` in `.env` or kill the process using port 3000

**Invalid JSON error?**
- Make sure your request body is valid JSON
- Check headers include `Content-Type: application/json`

## License

MIT
