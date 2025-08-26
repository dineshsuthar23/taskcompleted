import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Users = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        // const data = axios.get('http://127.0.0.1:3000/api/allUser')
        // console.log(data)
        // setUsers(data)
        setUsers([
            {
                fname: 'dinesh',
                lname: 'suthar',
                username: 'dinesh007',
                email: 'dinesh2Gmail.com',
                password: '321321',
                passwordConfirm: '321321',
                dob: '21/1/2000',
                profile: 'pic'
            },
            {
                fname: 'dinesh',
                lname: 'suthar',
                username: 'dinesh007',
                email: 'dinesh2Gmail.com',
                password: '321321',
                passwordConfirm: '321321',
                dob: '21/1/2000',
                profile: 'pic'
            }
        ])
    }, [])
    console.log(users)
    
    const editDetails = (e) => {
        const id = e._id
        console.log(id)

    }
    const deleteDetails = (e) => {

    }


    return (
        <>
            <h1>Users</h1>
            {users ? users.map((x) => (
                <div style={{ display: 'flex' }}>
                    <ul key={x.id}>
                        <li>First Name: {x.fname}</li>
                        <li>Last Name: {x.lname}</li>
                        <li>Username: {x.username}</li>
                        <li>Email.Address: {x.email}</li>
                        <li>Date of Birth: {x.dob}</li>
                    </ul>
                    <button onClick={editDetails}>Edit</button>
                    <button onClick={deleteDetails}>Delete</button>
                </div>
            ))
                : <h1>No user Found</h1>
            }
        </>
    )
}

export default Users
