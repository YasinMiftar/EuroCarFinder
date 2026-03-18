const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to EuroCarFinder API!');
});

// Here you can add more routes for the API
// Example: 
// app.get('/cars', (req, res) => { });

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});