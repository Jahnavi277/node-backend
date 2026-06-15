const mongoose = require('mongoose');

const SystemLogSchema = new mongoose.Schema({
    level: {
        type: String,
        required: true,
        enum: ['INFO', 'WARN', 'ERROR', 'FATAL']
    },
    message: {
        type: String,
        required: true
    },
    source: {
        type: String,
        required: true
    },
    cpuUsage: {
        type: Number,
        default: null
    },
    memoryUsage: {
        type: Number,
        default: null
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

module.exports = mongoose.model('SystemLog', SystemLogSchema);