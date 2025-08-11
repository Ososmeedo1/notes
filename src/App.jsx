import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout.jsx'
import Home from './Components/Home/Home.jsx'
import Register from './Components/Register/Register.jsx'
import Login from './Components/Login/Login.jsx'
import AddingNotes from './Components/AddingNotes/AddingNotes.jsx'
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute.jsx'

export default function App() {
  
  const routers = createBrowserRouter([{
    path: '', element: <Layout/>, children: [
      {index: true, element: <ProtectedRoute><Home/></ProtectedRoute>},
      {path: "add", element: <ProtectedRoute><AddingNotes/></ProtectedRoute>}
    ]
  },
  {
    path: 'register', element: <Register/>
  },
  {
    path: 'login', element: <Login/>
  }

])
  
  return <>
    <RouterProvider router={routers}></RouterProvider>
  </>
}
