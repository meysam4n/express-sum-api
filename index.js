const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Sum API is running!',
    endpoint: 'POST /sum',
    example: {
      numbers: [1, 2, 3, -5, 4.5]
    },
    response: {
      sum: 5.5,
      count: 5,
      numbers: [1, 2, 3, -5, 4.5]
    }
  });
});

app.post('/sum', (req, res) => {
  const { numbers } = req.body;

  // Case 1: missing field or explicitly null/undefined
  if (!Array.isArray(numbers)) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Request body must contain a "numbers" field that is an array of numbers'
    });
  }

  // Case 2: contains non-number values (including NaN, null, strings, objects, etc.)
  const hasInvalidItem = numbers.some(item => typeof item !== 'number' || isNaN(item));
  if (hasInvalidItem) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'All elements in the "numbers" array must be valid numbers'
    });
  }

  // All good → calculate sum
  const sum = numbers.reduce((acc, curr) => acc + curr, 0);

  res.json({
    sum,
    count: numbers.length,
    numbers
  });
});


module.exports = app;  // ← ADD THIS LINE

// Keep the server start only when run directly
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}