const mongoose = require('mongoose');

const CategorySchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    default: 'expense',
  },
}, { timestamps: true });

const Category = mongoose.model('Category', CategorySchema);

module.exports = Category;
