const express = require('express');
const { resolve } = require('path');
const connectDB = require('./config/db')
const cors = require('cors')
const ItemsRouter = require('./route/ItemRoute')

const app = express();
const port = 3010;

app.use(express.static('static'));

app.use(express.json())
app.use(cors())
connectDB()

app.use('/api/item',ItemsRouter)

app.get('/', (req, res) => {
  res.sendFile(resolve(__dirname, 'pages/index.html'));
});