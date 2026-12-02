const mongoose = require('mongoose');
const { Monarch } = require('./models/monarch.js');

async function run() {
  await mongoose.connect('mongodb://127.0.0.1:27017/monarch_db');

  try {
    const invalidDoc = new Monarch({ title: 'Lumina' });
    await invalidDoc.save();
  } catch (err) {
    console.log('Ожидаемая ошибка валидации:', err.message);
  }

  const lumina = new Monarch({
    title: 'Lumina',
    nick: 'lumina_7_3',
    element: 'Light',
    domain: 'Dawnspire',
    powerLevel: 92,
    avatar: '/images/lumina.png',
    desc: 'Хранительница рассветного шпиля и сияющего света.'
  });

  const saved = await lumina.save();
  console.log('Сохранён документ:', saved);
  await mongoose.connection.close();
}

run().catch(console.error);
