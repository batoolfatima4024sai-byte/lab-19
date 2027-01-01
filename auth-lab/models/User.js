// models/User.js
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: String,
    password: String,
    role: { type: String, enum: ['user', 'admin', 'manager'], default: 'user' }
});

module.exports = mongoose.model('User', UserSchema);
