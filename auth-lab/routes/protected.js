

const express = require('express');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/profile', authenticate, (req, res) => {
    res.json({ message: `Hello user ${req.user.userId}` });
});

router.get('/admin', authenticate, authorize(['admin']), (req, res) => {
    res.json({ message: "Welcome Admin" });
});

router.get('/manager', authenticate, authorize(['manager']), (req, res) => {
    res.json({ message: "Welcome Manager" });
});

module.exports = router;
