var express = require("express");
const path = require('path');
var app = express();
var port = process.env.port || 3002;

app.use(express.static(path.join(__dirname, 'public')));

function add(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number' || !isFinite(a) || !isFinite(b)) {
    return NaN;
  }
  return a + b;
}

app.get('/add', (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).json({ error: "Invalid input: please provide two valid numbers for 'a' and 'b'." });
  }

  const result = add(a, b);
  res.json({ a, b, result });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

module.exports = { app, add };