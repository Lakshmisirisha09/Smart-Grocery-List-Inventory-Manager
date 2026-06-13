const GroceryItem = require('../models/GroceryItem');

// GET /api/dashboard/summary
const getSummary = async (req, res) => {
  try {
    const uid       = req.user._id;
    const today     = new Date();
    const sevenDays = new Date(Date.now() + 7 * 864e5);

    const all = await GroceryItem.find({ user: uid });

    const totalItems       = all.length;
    const lowStockItems    = all.filter(i => i.quantity <= i.minStockLevel).length;
    const expiringSoon     = all.filter(i => i.expiryDate && i.expiryDate <= sevenDays && i.expiryDate >= today).length;
    const expiredItems     = all.filter(i => i.expiryDate && i.expiryDate < today).length;

    // Category breakdown
    const catMap = {};
    all.forEach(i => { catMap[i.category] = (catMap[i.category] || 0) + 1; });
    const categoryData = Object.entries(catMap).map(([name, count]) => ({ name, count }));

    // 5 most recently added
    const recentItems = [...all].sort((a, b) => b.createdAt - a.createdAt).slice(0, 5);

    res.json({ totalItems, lowStockItems, expiringSoonItems: expiringSoon, expiredItems, categoryData, recentItems });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch dashboard', error: err.message });
  }
};

module.exports = { getSummary };
