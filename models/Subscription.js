const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const subscriptionSchema = new Schema({
  user: { 
    type: Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  name: { type: String, required: true },
  amount: { type: Number, required: true },
  day: { type: Number, required: true }, // 1–31
}, { timestamps: true });

module.exports = mongoose.model('Subscription', subscriptionSchema);
