const express = require('express');

const app = express();

app.get('/node', (req, res) => {
    res.send(`
        <h1>Welcome to Cloud Solitaire Technologies</h1>
        <h2>Application: Node.js</h2>
        <h2>Version: 1.0</h2>
        <h2>Developer: krina</h2>
    `);
});

app.get('/health', (req, res) => {
    res.status(200).send('Healthy');
});

app.listen(3000, '0.0.0.0', () => {
    console.log('Server running on port 3000');
});