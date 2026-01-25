const express = require('express');
const app = express();

require('dotenv').config();
const PORT = process.env.PORT || 5000;

app.use(express.json());

require('./config/database').connect();