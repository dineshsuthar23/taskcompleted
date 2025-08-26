import { Children, useState } from 'react'
import './App.css'
import Login from './Components/Login'
import Registration from './Components/Registration'
import Layout from './Layout'
import Home from './Components/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Users from './Components/Users'

function App() {
  const [count, setCount] = useState(0)
  const router = createBrowserRouter([{
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/login',
        element: <Login />
      },
      {
        path: '/register',
        element: <Registration />
      },
      {
        path: '/users',
        element: <Users />
      },
    ]
  }])
  return (
    <>
      <RouterProvider router={router}>

      </RouterProvider>
    </>
  )
}

export default App
