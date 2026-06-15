require('dotenv').config();  // ← FIRST LINE NOW

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const eventLogRoutes = require('./routes/eventLogs');
const systemLogRoutes = require('./routes/systemLogs');

const app = express();
const PORT = process.env.PORT || 3001;

// Debug - remove after testing
console.log('MONGO_URI:', process.env.MONGO_URI ? 'Found ✅' : 'NOT FOUND ❌');

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/event-logs', eventLogRoutes);
app.use('/system-logs', systemLogRoutes);

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'Node.js backend running', port: PORT });
});

app.listen(PORT, () => {
    console.log(`Node.js backend running on http://localhost:${PORT}`);
});