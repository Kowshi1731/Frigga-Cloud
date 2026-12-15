import mongoose from 'mongoose';
import { CATEGORIES, warrantyInfo } from './warranty.js';

const schema = new mongoose.Schema({
  name: { type: String, required: [true, 'Product name is required'], trim: true, maxlength: 100 },
  store: { type: String, trim: true, maxlength: 100, default: '' },
  serialNumber: { type: String, trim: true, maxlength: 60, default: '' },
  category: { type: String, enum: CATEGORIES, default: 'Other' },
  price: { type: Number, min: [0, 'Price cannot be negative'], default: 0 },
  purchaseDate: {
    type: Date,
    required: [true, 'Purchase date is required'],
    validate: { validator: (d) => d <= new Date(), message: 'Purchase date cannot be in the future' },
  },
  warrantyMonths: {
    type: Number,
    required: [true, 'Warranty length is required'],
    min: 1,
    max: 240,
    validate: { validator: Number.isInteger, message: 'Warranty months must be a whole number' },
  },
}, { timestamps: true });

// Status is computed on read, so it never goes stale in the database.
schema.set('toJSON', {
  transform: (_doc, ret) => ({ ...ret, ...warrantyInfo(ret.purchaseDate, ret.warrantyMonths) }),
});

export default mongoose.model('Item', schema);
