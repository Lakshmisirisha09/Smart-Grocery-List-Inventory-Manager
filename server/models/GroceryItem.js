const mongoose = require('mongoose');

const groceryItemSchema = new mongoose.Schema({
  user:          { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:          { type: String, required: [true, 'Item name is required'], trim: true },
  category:      {
    type: String,
    enum: ['Fruits','Vegetables','Dairy','Grains & Cereals','Beverages','Snacks','Meat & Fish','Spices','Other'],
    default: 'Other'
  },
  quantity:      { type: Number, required: true, min: [0, 'Quantity cannot be negative'], default: 0 },
  unit:          { type: String, enum: ['kg','g','L','ml','pieces','packets','bottles','cans'], default: 'pieces' },
  minStockLevel: { type: Number, default: 1, min: 0 },
  expiryDate:    { type: Date, default: null },
  price:         { type: Number, min: 0, default: 0 },
  notes:         { type: String, trim: true, default: '' },
}, { timestamps: true });

// Virtual: is low stock?
groceryItemSchema.virtual('isLowStock').get(function () {
  return this.quantity <= this.minStockLevel;
});

// Virtual: is expiring within 7 days?
groceryItemSchema.virtual('isExpiringSoon').get(function () {
  if (!this.expiryDate) return false;
  const sevenDays = new Date(Date.now() + 7 * 864e5);
  return this.expiryDate <= sevenDays && this.expiryDate >= new Date();
});

// Virtual: already expired?
groceryItemSchema.virtual('isExpired').get(function () {
  return this.expiryDate ? this.expiryDate < new Date() : false;
});

groceryItemSchema.set('toJSON',   { virtuals: true });
groceryItemSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('GroceryItem', groceryItemSchema);
