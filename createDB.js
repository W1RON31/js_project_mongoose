const { MongoClient } = require('mongodb');
const data = require('./data.js').data;

console.log(data);

// const uri = 'mongodb://127.0.0.1:27017';
// const client = new MongoClient(uri);
// const dbName = 'monarch_db';
//
// async function main() {
//   await client.connect();
//   console.log('Успешное подключение к MongoDB! База:', dbName);
//   const db = client.db(dbName);
//   return 'done.';
// }
//
// main()
//   .then(console.log)
//   .catch(console.error)
//   .finally(() => client.close());
