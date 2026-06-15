const mongoose = require('mongoose');

const EventLogSchema = new mongoose.Schema({
    eventType: {
        type: String,
        required: true,
        enum: ['ERROR', 'WARNING', 'INFO', 'DEBUG']
    },
    message: {
        type: String,
        required: true
    },
    service: {
        type: String,
        required: true
    },
    userId: {
        type: String,
        default: null
    },
    metadata: {
        type: Object,
        default: {}
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

module.exports = mongoose.model('EventLog', EventLogSchema);