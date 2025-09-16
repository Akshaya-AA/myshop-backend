const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all products
router.get('/', (req, res) => {
    db.query('SELECT * FROM products', (err, result) => {
        if(err) return res.status(500).json({error: err});
        res.json(result);
    });
});

// Search product
router.get('/search', (req, res) => {
    const q = req.query.q;
    db.query(`SELECT * FROM products WHERE name LIKE ?`, [`%${q}%`], (err, result) => {
        if(err) return res.status(500).json({error: err});
        res.json(result);
    });
});

module.exports = router;
