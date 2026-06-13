const GroceryItem = require('../models/GroceryItem');

// GET /api/grocery  — list with optional search/category/sort
const getItems = async (req, res) => {
  try {
    const { search, category, sort } = req.query;
    const query = { user: req.user._id };

    if (search)                    query.name     = { $regex: search, $options: 'i' };
    if (category && category !== 'All') query.category = category;

    const sortMap = { name: { name: 1 }, quantity: { quantity: 1 }, expiry: { expiryDate: 1 } };
    const sortOpt = sortMap[sort] || { createdAt: -1 };

    const items = await GroceryItem.find(query).sort(sortOpt);
    res.json({ items, total: items.length });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch items', error: err.message });
  }
};

// GET /api/grocery/:id
const getItem = async (req, res) => {
  try {
    const item = await GroceryItem.findOne({ _id: req.params.id, user: req.user._id });
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch item', error: err.message });
  }
};

// POST /api/grocery
const createItem = async (req, res) => {
  try {
    const { name, quantity } = req.body;
    if (!name || quantity === undefined)
      return res.status(400).json({ message: 'Name and quantity are required' });

    const item = await GroceryItem.create({ user: req.user._id, ...req.body });
    res.status(201).json({ message: 'Item added successfully', item });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create item', error: err.message });
  }
};

// PUT /api/grocery/:id
const updateItem = async (req, res) => {
  try {
    const item = await GroceryItem.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item updated successfully', item });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update item', error: err.message });
  }
};

// DELETE /api/grocery/:id
const deleteItem = async (req, res) => {
  try {
    const item = await GroceryItem.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete item', error: err.message });
  }
};

// PATCH /api/grocery/:id/quantity  — increment / decrement
const updateQuantity = async (req, res) => {
  try {
    const { change } = req.body;   // e.g. +1 or -1
    const item = await GroceryItem.findOne({ _id: req.params.id, user: req.user._id });
    if (!item) return res.status(404).json({ message: 'Item not found' });

    item.quantity = Math.max(0, item.quantity + change);
    await item.save();
    res.json({ message: 'Quantity updated', item });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update quantity', error: err.message });
  }
};

// GET /api/grocery/alerts/lowstock
const getLowStock = async (req, res) => {
  try {
    const all = await GroceryItem.find({ user: req.user._id });
    const items = all.filter(i => i.quantity <= i.minStockLevel);
    res.json({ items, count: items.length });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch low-stock items', error: err.message });
  }
};

// GET /api/grocery/alerts/expiring
const getExpiringSoon = async (req, res) => {
  try {
    const sevenDays = new Date(Date.now() + 7 * 864e5);
    const items = await GroceryItem.find({
      user: req.user._id,
      expiryDate: { $ne: null, $lte: sevenDays },
    }).sort({ expiryDate: 1 });
    res.json({ items, count: items.length });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch expiring items', error: err.message });
  }
};

module.exports = { getItems, getItem, createItem, updateItem, deleteItem, updateQuantity, getLowStock, getExpiringSoon };
