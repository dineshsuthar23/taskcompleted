import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

const Registration = () => {
    const [data, setData] = useState({
        fname: '',
        lname: '',
        username: '',
        email: '',
        password: '',
        passwordConfirm: '',
        dob: '',
        profile: ''
    });
    const inputHandler = (e) => {

        setData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        const { fname, lname, email, username, password, passwordConfirm, dob, profile } = data
        if (!fname || !lname || !username || !email || !password || !passwordConfirm || !dob || !profile) {
            return alert('all fields are required')
        }
        if (password != passwordConfirm) {
            return alert('Password not match')
        }
        // const res = await axios.post('mongodb://127.0.0.1:27017/dinesh', data)
        console.log(data)
    }
    return (
        <>
            <form action="" onSubmit={submitHandler}>
                <input type="text" name='fname' onChange={inputHandler} placeholder='First Name' value={data.fname} /><br />
                <input type="text" name='lname' onChange={inputHandler} placeholder='Last Name' value={data.lname} /><br />
                <input type="text" name='username' onChange={inputHandler} placeholder='Unique Username' value={data.username} /><br />
                <input type="email" name='email' onChange={inputHandler} placeholder='E-mail' value={data.email} /><br />
                <input type="password" name='password' onChange={inputHandler} placeholder='Password' value={data.password} /><br />
                <input type="password" name='passwordConfirm' onChange={inputHandler} placeholder='Confirm Password' value={data.passwordConfirm} /><br />
                <label >Date of Birth: </label>
                <input type="date" name='dob' onChange={inputHandler} value={data.dob} /><br />
                <label >Uplode Profile Picture</label><br />
                <input type="file" name='profile' onChange={inputHandler} value={data.profile} /><br />

                <input type="submit" />
            </form>
            <h4>Already Registered: Go to <NavLink to={'/login'} >Login</NavLink></h4>
        </>
    )
}

export default Registration
