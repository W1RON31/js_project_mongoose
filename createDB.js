const { MongoClient } = require('mongodb');

const uri = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    await client.db('admin').command({ ping: 1 });
    const db = client.db('monarch_db');
    console.log('Успешное подключение к MongoDB! База:', db.databaseName);
  } catch (err) {
    console.error('Ошибка подключения к MongoDB:', err);
  } finally {
    await client.close();
  }
}

run();