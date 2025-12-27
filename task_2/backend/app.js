const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const route = require('./routes/registerRoute');

const app = express();

app.use(cors());
app.use(express.json())

mongoose.connect('mongodb://localhost:27017/angularPlusNodeTask_2').then(() => {
    console.log(`Db Connected Successfully`);
}).catch(() => {
    console.log(`Db not Connected`);
})

app.use('/api', route);

app.listen(5000, () => {
    console.log('app listening on port 5000');
})