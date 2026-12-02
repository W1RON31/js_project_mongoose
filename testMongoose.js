const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/monarch_db');

const Monarch = mongoose.model('Monarch', {
  name: String,
  element: String,
  domain: String,
  powerLevel: Number
});

const ignis = new Monarch({
  name: 'Ignis',
  element: 'Fire',
  domain: 'Ashlands',
  powerLevel: 95
});

ignis.save().then(() => {
  console.log('Пламя пробуждено:', ignis.name);
  mongoose.connection.close();
});
