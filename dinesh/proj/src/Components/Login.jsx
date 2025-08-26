import React, { useState } from 'react'
import axios from 'axios'
import { NavLink } from 'react-router-dom';

const Login = () => {
    const [data, setData] = useState({
        username: '',
        password: ''
    });
    const inputHandler = (e) => {

        setData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }
    const submitHandler = async (e) => {
        e.preventDefault();
        const { username, password } = data
        if (!username || !password) {
           return alert('all fields are required')
        }
        // const res = await axios.post('mongodb://127.0.0.1:27017/dinesh',data)
        console.log(data)
    }
    return (
        <>
            <form action="" onSubmit={submitHandler}>
                <input type="text" name='username' value={data.username} onChange={inputHandler} placeholder='Username, E-mail' /><br />
                <input type="text" name='password' value={data.password} onChange={inputHandler} placeholder='Password' /><br />
                <input type="submit" value={'Login'} />
            </form>
            <h4>Not Registered: Go to the <NavLink to={'/register'} >Registration</NavLink> Page</h4>
        </>
    )
}

export default Login
