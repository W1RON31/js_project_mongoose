const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const monarchSchema = new Schema({
  title: String,
  nick: {
    type: String,
    unique: true,
    required: true
  },
  element: String,
  domain: String,
  powerLevel: Number,
  avatar: String,
  desc: String,
  created: {
    type: Date,
    default: Date.now
  }
});

module.exports.Monarch = mongoose.model('Monarch', monarchSchema);
