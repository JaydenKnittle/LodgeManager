const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    res.json({ message: 'Buildings route working' });
});

module.exports = router;