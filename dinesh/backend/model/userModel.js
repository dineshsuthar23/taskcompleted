const mongoose = require('mongoose');

const sch = mongoose.Schema({
    fname: String,
    lname: String,
    username: String,
    email: String,
    password: String,
    passwordConfirm: String,
    dob: String,
    profile: String,
})

const Users = mongoose.model('users', sch)

module.exports = {Users}