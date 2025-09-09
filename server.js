const express = require('express');
const app = express();

// Azure sets the PORT environment variable
const port = process.env.PORT || 80;  // Use 80 as default if PORT not set

app.get('/', (req, res) => {
  res.send('Hello from Dockerized Node.js App!');
});

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});
