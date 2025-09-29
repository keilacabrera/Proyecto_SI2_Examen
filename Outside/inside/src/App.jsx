import { useState } from 'react'
import './App.css'
import Home from './components/pages/Home'
import Register from './components/pages/Register'
import Residentes from './components/pages/Residentes'
import Login from './components/pages/Login'
import Edit from './components/pages/Edit'
import Pagos from './components/pages/Pagos'
import Navbar from './components/layout/Navbar'
import { Routes, Route, useLocation } from 'react-router-dom'
import ProtectedRoute from './components/context/ProtectedRoutes'
import PasswordResetRequest from './components/context/PasswordResetRequest'
import PasswordReset from './components/context/PasswordReset'
import Condominio from './components/pages/departaments/Condominio'
import Apartaments from './components/pages/departaments/Apartaments'
import Inicio from './components/pages/Inicio'

function App() {
  const location = useLocation()
  const noNavbar = location.pathname === "/" || location.pathname.includes("password")

  return (
    <>
      {
        noNavbar ?
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/request/password_reset" element={<PasswordResetRequest />} />
            <Route path="/password-reset/:token" element={<PasswordReset />} />
          </Routes>

          :

          <Navbar
            content={
              <Routes>
                <Route element={<ProtectedRoute />}>
                  <Route path="/home" element={<Home />} />
                  <Route path="/residentes" element={<Residentes />} />
                  <Route path="/residentes/edit/:id" element={<Edit />} />
                  <Route path="/residentes/register" element={<Register />} />
                  <Route path="/condominio" element={<Condominio />} />
                  <Route path="/apartaments" element={<Apartaments />} />  
                  <Route path="/inicio" element={<Inicio />} /> 
                  <Route path="/pagos" element={<Pagos />} />
                </Route>
              </Routes>

            }
          />
      }
    </>
  )
}

export default App
