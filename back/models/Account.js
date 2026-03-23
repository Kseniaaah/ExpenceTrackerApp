const mongoose = require('mongoose');

const AccountSchema = mongoose.Schema({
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
    default: 'other',
  },
  balance: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

const Account = mongoose.model('Account', AccountSchema);

module.exports = Account;
