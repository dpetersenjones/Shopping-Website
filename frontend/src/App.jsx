import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Home from "./pages/Home"
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'
import Product from './pages/Product'
import Cart from './pages/Cart'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import ProtectedRoute from './components/ProtectedRoute'
import "./styles/Forms.css"
import "./styles/Cart.css"
import "./styles/Banner.css"
import "./styles/Profile.css"
import TopBanner from './components/TopBanner'
import SecondaryBanner from './components/SecondaryBanner'
import OnSaleBanner from './components/OnSaleBanner'
import Footer from './components/Footer'
import Personal from './pages/Personal'

function Logout() {
  localStorage.clear();
  return <Navigate to ="/login" />
}

function RegisterAndLogout() {
  localStorage.clear()
  return <Register />
}

function App() {
  return (
    <>
    <TopBanner />
    <SecondaryBanner />
    <OnSaleBanner />
    <BrowserRouter>
      <Routes>
        <Route 
        path="/fake-home" 
        element = { 
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
          }
       />
       <Route 
        path="profile" 
        element = { 
          <ProtectedRoute>
            <Personal />
          </ProtectedRoute>
          }
       />
       <Route path='/' element = { <Home /> }/>
       <Route path='/cart' element = { <Cart /> }/>
       <Route path="/login" element = { <Login /> }/>
       <Route path="/logout" element = { <Logout /> }/>
       <Route path="/register" element = { <Register /> }/>
       <Route path="/product" element = { <Product /> }/>
       <Route path="/test-profile" element = { <Personal />} />
       <Route path='*' element = { <NotFound /> } />
      </Routes>
    </BrowserRouter>
    <Footer />
    </>
  )
}


export default App
