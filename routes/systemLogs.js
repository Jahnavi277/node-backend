const express = require('express');
const router = express.Router();
const SystemLog = require('../models/SystemLog');

// CREATE — POST /system-logs
router.post('/', async (req, res) => {
    try {
        const log = new SystemLog(req.body);
        const saved = await log.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// READ ALL — GET /system-logs  (with optional ?level=ERROR filter)
router.get('/', async (req, res) => {
    try {
        const filter = {};
        if (req.query.level) filter.level = req.query.level;
        if (req.query.source) filter.source = req.query.source;

        const logs = await SystemLog.find(filter).sort({ timestamp: -1 }).limit(100);
        res.json(logs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// READ ONE — GET /system-logs/:id
router.get('/:id', async (req, res) => {
    try {
        const log = await SystemLog.findById(req.params.id);
        if (!log) return res.status(404).json({ error: 'Log not found' });
        res.json(log);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE — PUT /system-logs/:id
router.put('/:id', async (req, res) => {
    try {
        const updated = await SystemLog.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updated) return res.status(404).json({ error: 'Log not found' });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE — DELETE /system-logs/:id
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await SystemLog.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'Log not found' });
        res.json({ message: 'System log deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;