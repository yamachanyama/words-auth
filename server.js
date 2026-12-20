const express = require('express');
const path = require('node:path');
const { MongoClient, ObjectId } = require('mongodb');
const CONTACTS_COLLECTION = 'words';

require('dotenv').config();

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'dist/words-auth/browser')));

let db;

function handleError(res, reason, message, code = 500) {
  console.error(`ERROR: ${reason}`);
  res.status(code).json({ error: message });
}

function asyncRoute(message, handler) {
  return async (req, res) => {
    try {
      await handler(req, res);
    } catch (error) {
      handleError(res, error instanceof Error ? error.message : String(error), message);
    }
  };
}

async function start() {
  const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://localhost:27017/test');

  try {
    await client.connect();
    db = client.db();
    console.log('Database connection ready');

    const server = app.listen(process.env.PORT || 8080, () => {
      console.log('App now running on port', server.address().port);
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

start();

// CONTACTS API ROUTES BELOW
/*  "/api/contacts"
 *    GET: finds all contacts
 *    POST: creates a new contact
 */

app.get('/api/contacts/:skip/:ok_ng/:pageSize', asyncRoute('Failed to get contacts.', async (req, res) => {
  const filter = { NG: req.params.ok_ng === 'OK' ? 'OK' : 'NG' };
  const docs = await db.collection(CONTACTS_COLLECTION)
    .find(filter)
    .sort({ createDate: -1 })
    .skip(Number.parseInt(req.params.skip, 10))
    .limit(Number.parseInt(req.params.pageSize, 10))
    .toArray();
  res.status(200).json(docs);
}));

app.get('/api/search/:id', asyncRoute('Failed to get contact', async (req, res) => {
  const query1 = { word: new RegExp(`.*${req.params.id}.*`, 'i') };
  const query2 = { meaning: new RegExp(`.*${req.params.id}.*`, 'i') };
  const docs = await db.collection(CONTACTS_COLLECTION)
    .find({ $or: [query1, query2] })
    .toArray();
  res.status(200).json(docs);
}));

app.get('/api/count/:ok_ng', asyncRoute('Failed to get contact', async (req, res) => {
  const filter = { NG: req.params.ok_ng === 'OK' ? 'OK' : 'NG' };
  const count = await db.collection(CONTACTS_COLLECTION).countDocuments(filter);
  res.status(200).json(count);
}));

app.post('/api/contact', asyncRoute('Failed to create new contact.', async (req, res) => {
  const newDoc = req.body;
  if (!newDoc?.word) {
    handleError(res, 'Invalid user input', 'Must provide a word.', 400);
    return;
  }

  newDoc.createDate = new Date();
  const result = await db.collection(CONTACTS_COLLECTION).insertOne(newDoc);
  res.status(201).json(result);
}));

/*  "/api/contacts/:id"
 *    GET: find contact by id
 *    PUT: update contact by id
 *    DELETE: deletes contact by id
 */
app.get('/api/contact/:id', asyncRoute('Failed to get contact', async (req, res) => {
  const doc = await db.collection(CONTACTS_COLLECTION).findOne({ _id: new ObjectId(req.params.id) });
  res.status(200).json(doc);
}));

app.put('/api/contact/:id', asyncRoute('Failed to update contact', async (req, res) => {
  const updateDoc = req.body;
  delete updateDoc._id;
  if (updateDoc.NG === 'NG') {
    updateDoc.createDate = new Date();
  }
  await db.collection(CONTACTS_COLLECTION).updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: updateDoc }
  );
  updateDoc._id = req.params.id;
  res.status(200).json(updateDoc);
}));

app.delete('/api/contact/:id', asyncRoute('Failed to delete contact', async (req, res) => {
  await db.collection(CONTACTS_COLLECTION).deleteOne({ _id: new ObjectId(req.params.id) });
  res.status(200).json(req.params.id);
}));