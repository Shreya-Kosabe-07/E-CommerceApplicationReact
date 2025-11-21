const router = require("express").Router();
const Cart = require("../models/cart");
const auth = require("../middleware/auth");

// GET cart
router.get("/", auth, async (req, res) => {
    try {
        const items = await Cart.find({ userId: req.userId });
        res.json(items);
    } catch (err) {
        console.error('Get cart error:', err);
        res.status(500).json({ message: 'Server error' });
    }
});

// ADD to cart
router.post("/", auth, async (req, res) => {
    try {
        const { productId } = req.body;
        if (!productId) return res.status(400).json({ message: 'Missing productId' });
        const existing = await Cart.findOne({ userId: req.userId, productId });
        
        if (existing) {
            existing.quantity = (existing.quantity || 0) + 1;
            await existing.save();
        } else {
            await Cart.create({ userId: req.userId, productId, quantity: 1 });
        }
        res.json({ message: "Added" });
    } catch (err) {
        console.error('Add to cart error:', err);
        res.status(500).json({ message: 'Server error' });
    }
});

// UPDATE qty
router.put("/:id", auth, async (req, res) => {
    try {
        await Cart.findByIdAndUpdate(req.params.id, { quantity: req.body.quantity });
        res.json({ message: "Updated" });
    } catch (err) {
        console.error('Update cart error:', err);
        res.status(500).json({ message: 'Server error' });
    }
});

// DELETE
router.delete("/:id", auth, async (req, res) => {
    try {
        await Cart.findByIdAndDelete(req.params.id);
        res.json({ message: "Removed" });
    } catch (err) {
        console.error('Delete cart error:', err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
