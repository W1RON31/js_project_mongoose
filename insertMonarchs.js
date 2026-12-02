const { MongoClient } = require('mongodb');

const uri = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);

const monarchs = [
  {
    name: 'Ignis',
    element: 'Fire',
    domain: 'Ashlands',
    powerLevel: 95
  },
  {
    name: 'Lumina',
    element: 'Light',
    domain: 'Dawnspire',
    powerLevel: 92
  },
  {
    name: 'Umbra',
    element: 'Shadow',
    domain: 'Nightfall',
    powerLevel: 94
  }
];

async function run() {
  try {
    await client.connect();
    const db = client.db('monarch_db');
    const collection = db.collection('monarchs');

    const result = await collection.insertMany(monarchs);
    console.log('Добавлено сущностей:', result.insertedCount);
  } catch (err) {
    console.error('Ошибка записи в MongoDB:', err);
  } finally {
    await client.close();
  }
}

run();
