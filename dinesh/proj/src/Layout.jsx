import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const Layout = () => {
    return (
        <>
            <nav>
                <NavLink to={'/'}>Home</NavLink>
                <NavLink to={'/login'}>Login</NavLink>
                <NavLink to={'/register'}>Register</NavLink>
                <NavLink to={'/users'}>Users</NavLink>
            </nav>
            <Outlet />
        </>
    )
}

export default Layout
