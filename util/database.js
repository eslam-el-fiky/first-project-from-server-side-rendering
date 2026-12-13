
const mongodb = require('mongodb');
const MongoClient = mongodb.MongoClient;

let _db;
let _client;

const mongoConnect = callback => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    console.error('Missing MONGODB_URI environment variable.');
    process.exit(1);
  }

  MongoClient.connect(
    mongoUri
  )
    .then(client => {
      console.log('Connected!');

      _client = client;
      _db = client.db(process.env.DB_NAME || 'shop');

      callback();
    })
    .catch(err => {
      console.error('MongoDB connection error:', err);
    });
};

const getDb = () => {
  if (_db) {
    return _db;
  }

  throw new Error('No database found!');
};

exports.mongoConnect = mongoConnect;
exports.getDb = getDb;
