const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for parsing JSON bodies
app.use(express.json());

// Route for tracking buses
app.get('/api/bus-tracking', (req, res) => {
    // Logic for tracking buses goes here
    res.send('Bus tracking data');
});

// Route for reporting safety issues
app.post('/api/safety-report', (req, res) => {
    const report = req.body;
    // Logic for handling safety reports goes here
    fs.appendFile('safety_reports.txt', JSON.stringify(report) + '\n', (err) => {
        if (err) {
            return res.status(500).send('Error saving report');
        }
        res.status(201).send('Report saved');
    });
});

// Route for handling file uploads (dummy examples)
app.post('/api/upload', (req, res) => {
    // Logic for handling file uploads
    res.send('File uploaded');
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
