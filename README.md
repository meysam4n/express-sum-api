# Sum API

A tiny Express.js API that receives an array of numbers and returns their sum.

## Quick Start

```bash
npm install
npm start
# Server runs at http://localhost:3000
```

## API Endpoint

**POST** `/sum`

### Request body
```json
{
  "numbers": [1, 2, 3, 4.5, -10]
}
```

### Response
```json
{
  "sum": 0.5,
  "count": 5,
  "numbers": [1, 2, 3, 4.5, -10]
}
```

## curl Examples (copy-paste ready)

```bash
# Success – valid numbers
curl -X POST http://localhost:3000/sum \
  -H "Content-Type: application/json" \
  -d '{"numbers": [10, 20, 30, -15, 5.5]}'

# Empty array (sum = 0)
curl -X POST http://localhost:3000/sum \
  -H "Content-Type: application/json" \
  -d '{"numbers": []}'

# Missing "numbers" field → 400
curl -X POST http://localhost:3000/sum \
  -H "Content-Type: application/json" \
  -d '{}'

# Invalid values → 400
curl -X POST http://localhost:3000/sum \
  -H "Content-Type: application/json" \
  -d '{"numbers": [1, 2, "hello", null, {}]}'
```

Pretty output (if you have `jq`):
```bash
curl -s -X POST http://localhost:3000/sum \
  -H "Content-Type: application/json" \
  -d '{"numbers": [8, 8, 8, 8]}' | jq
```

## Postman

Just create a new POST request to `http://localhost:3000/sum`  
→ Headers → `Content-Type: application/json`  
→ Body → raw → JSON → paste any of the examples above.

## Tests

```bash
npm test
```

All tests are written with **Jest + Supertest** (5 passing tests).

## Root route (helpful info)

Visit http://localhost:3000 in your browser for a quick overview.

---

Thank you for reviewing!  
Looking forward to your feedback