const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;  // You can change this to any available port

// Serve static files (your HTML, CSS, JS, etc.)
app.use(express.static(path.join(__dirname, 'public')));

// Serve index.html at the root URL
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
