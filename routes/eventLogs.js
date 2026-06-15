const express = require('express');
const router = express.Router();
const EventLog = require('../models/EventLog');

// CREATE — POST /event-logs
router.post('/', async (req, res) => {
    try {
        const log = new EventLog(req.body);
        const saved = await log.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// READ ALL — GET /event-logs  (with optional ?type=ERROR filter)
router.get('/', async (req, res) => {
    try {
        const filter = {};
        if (req.query.type) filter.eventType = req.query.type;
        if (req.query.service) filter.service = req.query.service;

        const logs = await EventLog.find(filter).sort({ timestamp: -1 }).limit(100);
        res.json(logs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// READ ONE — GET /event-logs/:id
router.get('/:id', async (req, res) => {
    try {
        const log = await EventLog.findById(req.params.id);
        if (!log) return res.status(404).json({ error: 'Log not found' });
        res.json(log);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE — PUT /event-logs/:id
router.put('/:id', async (req, res) => {
    try {
        const updated = await EventLog.findByIdAndUpdate(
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

// DELETE — DELETE /event-logs/:id
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await EventLog.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'Log not found' });
        res.json({ message: 'Event log deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;