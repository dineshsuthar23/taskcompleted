const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:12017/ArTech')
    .then(() => { console.log('DataBase is connected') })
    .catch((err) => { console.log('Database Error: ', err) })

    console.log("object")