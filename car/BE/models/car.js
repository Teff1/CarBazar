const mongoose = require('mongoose');

const carSchema = new mongoose.Schema(
  {
    brand: { type: String, required: true },
    model: { type: String, required: true },
    registration: {
  type: String,
  required: true,
  match: [/^(0[1-9]|1[0-2])\/(19|20)\d{2}$/, 'Invalid registration format (MM/YYYY)'],
  validate: {
    validator: function(value) {
      const [month, year] = value.split('/').map(Number);
      const now = new Date();
      return new Date(year, month - 1) <= now;
    },
    message: 'Registration date cannot be in the future',
  }
},

    mileage: { type: Number, required: true },
    power: { type: Number },
    price: { type: Number },
    color: { type: String },
    typeId: { type: mongoose.Schema.Types.ObjectId, ref: 'CarType' }, // NEW
  },
  { timestamps: true }
);

module.exports = mongoose.model('Car', carSchema);
