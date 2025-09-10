const express = require('express');
const app = express();

// Azure sets the PORT environment variable
const port = process.env.PORT || 80;  // Use 80 as default if PORT not set

app.get('/', (req, res) => {
  res.send('Hello SIDDHARDHA Project-38 Deploy Dockerized App to Azure Web App for Containers!');
});

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});
