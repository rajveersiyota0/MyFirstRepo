const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const busSchema = new Schema({
  busNumber: {
    type: String,
    required: true,
    unique: true
  },
  route: {
    type: String,
    required: true
  },
  capacity: {
    type: Number,
    required: true
  },
  driverName: {
    type: String,
    required: true
  }
});

const Bus = mongoose.model('Bus', busSchema);

module.exports = Bus;