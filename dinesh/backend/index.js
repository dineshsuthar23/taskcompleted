const express = require('express');
const router = require('./router/router');
const app = express();
require('./config/db');

app.use(express.json())
app.use('/api', router)

app.listen(3000, () => {
    console.log('Server is Running');
})