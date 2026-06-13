const router  = require('express').Router();
const { protect } = require('../middleware/auth');
const {
  getItems, getItem, createItem, updateItem, deleteItem,
  updateQuantity, getLowStock, getExpiringSoon,
} = require('../controllers/groceryController');

// All routes require auth
router.use(protect);

// Alert routes BEFORE /:id to avoid param collision
router.get('/alerts/lowstock', getLowStock);
router.get('/alerts/expiring', getExpiringSoon);

router.route('/').get(getItems).post(createItem);
router.route('/:id').get(getItem).put(updateItem).delete(deleteItem);
router.patch('/:id/quantity', updateQuantity);

module.exports = router;
