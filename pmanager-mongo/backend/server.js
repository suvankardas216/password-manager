const express = require('express')
const dotenv = require('dotenv')
const bodyparser = require('body-parser')
const cors = require('cors')
dotenv.config()

const { MongoClient } = require('mongodb');

const url = process.env.MONGO_URI;
const client = new MongoClient(url);

// Database Name
const dbName = 'PasswordManager';
const app = express()
const port = 3000
app.use(bodyparser.json())
app.use(cors())

client.connect();

app.get('/', async (req, res) => {    
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const findResult = await collection.find({}).toArray();
    res.json(findResult)
})

app.post('/', async (req, res) => { 
    const password = req.body   
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const findResult = await collection.insertOne(password);
    res.send({success:true, result: findResult})
})

app.put('/', async (req, res) => {
    const { id, site, username, password } = req.body;

    if (!id) {
        return res.status(400).json({ success: false, error: 'ID is required' });
    }

    const db = client.db(dbName);
    const collection = db.collection('passwords');

    const result = await collection.updateOne(
        { id },
        { $set: { site, username, password } }
    );

    if (result.matchedCount === 0) {
        return res.status(404).json({ success: false, error: 'Password not found' });
    }

    res.json({ success: true, result });
});


app.delete('/', async (req, res) => {
    const { id } = req.body;

    if (!id) {
        return res.status(400).json({ success: false, error: 'id is required' });
    }

    const db = client.db(dbName);
    const collection = db.collection('passwords');

    try {
        const result = await collection.deleteOne({ id });

        if (result.deletedCount === 0) {
            return res.status(404).json({ success: false, error: 'Password not found' });
        }

        res.send({ success: true, result });
    } catch (error) {
        console.error("Error deleting password:", error);
        res.status(500).json({ success: false, error: 'Server error' });
    }
});

console.log(process.env.MONGO_URI)
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
