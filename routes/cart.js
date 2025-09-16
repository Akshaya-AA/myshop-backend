const express = require('express');
const router = express.Router();
const db = require('../db');

// Get cart
router.get('/', (req, res) => {
    db.query('SELECT * FROM cart', (err, result) => {
        if(err) return res.status(500).json({error: err});
        res.json(result);
    });
});

// Add to cart
router.post('/', (req, res) => {
    const { product_id, name, price, image, quantity } = req.body;
    db.query(
        'INSERT INTO cart (product_id, name, price, image, quantity) VALUES (?, ?, ?, ?, ?)',
        [product_id, name, price, image, quantity],
        (err, result) => {
            if(err) return res.status(500).json({error: err});
            res.json({message: 'Added to cart'});
        }
    );
});

// Update quantity
router.put('/:id', (req, res) => {
    const { quantity } = req.body;
    const { id } = req.params;
    db.query('UPDATE cart SET quantity=? WHERE id=?', [quantity, id], (err, result) => {
        if(err) return res.status(500).json({error: err});
        res.json({message: 'Cart updated'});
    });
});

// Delete item
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM cart WHERE id=?', [id], (err, result) => {
        if(err) return res.status(500).json({error: err});
        res.json({message: 'Item removed'});
    });
});

module.exports = router;
