const Users = require('../model/userModel');

// get all users
const getAllUser = async () => {
    const allUser = await Users.find();
    res.status(200).json(allUser)
}

// creae new user
const createUser = async () => {
    const data = {
        fname: req.body.fname,
        lname: req.body.lname,
        username: req.body.username,
        email: req.body.email,
        password: req.body.password,
        passwordConfirm: req.body.passwordConfirm,
        dob: req.body.dob,
        profile: req.body.profile
    }
    if (!fname || !lname || !username || !email || !password || !passwordConfirm || !dob || !profile) {
        return res.send('All fields are Mendatory')
    }

    const usernameExist = await Users.findOne({ username })
    if (usernameExist) {
        return res.send('Username already Used')
    } 
    
    const emailExist = await Users.findOne({ email })
    if (emailExist) {
        return res.send('Email already Used')
    }

    const user = new Users(data)
    const sav = await Users.save();
    if (!sav) {
        return res.send('User not saved in DataBase')
    }
    res.status(201).json({ msg: 'New User Created', newUser: user })
}

// login User
const login = async () => {
    const data = {
        username: req.body.username,
        email: req.body.email,
        password: req.body.password
    }
    if (!username || !password) {
        return res.send('All fields are Mendatory')
    }

    const exist = await Users.findOne({ username })
    if (!exist) {
        return res.send('User not Found')
    }

    res.status(200).json({ msg: 'Login successfull', newUser: exist })
}

module.exports = { getAllUser, createUser, login }