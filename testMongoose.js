const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/monarch_db');

const schema = mongoose.Schema({
  name: String,
  element: String,
  domain: String,
  powerLevel: Number
});

schema.methods.roar = function () {
  console.log(`${this.name} пробуждает стихию (${this.element})`);
};

const Monarch = mongoose.model('Monarch', schema);

const ignis = new Monarch({
  name: 'Ignis',
  element: 'Fire',
  domain: 'Ashlands',
  powerLevel: 95
});

ignis.save().then(() => {
  ignis.roar();
  mongoose.connection.close();
});
