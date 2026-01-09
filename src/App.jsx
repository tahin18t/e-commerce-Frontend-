import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from "./pages/HomePage"
import LoginPage from "./pages/LoginPage"
import VerifyPage from "./pages/VerifyPage"
import CartListPage from "./pages/CartListPage"
import ProductPage from './pages/ProductPage'
import ProfilePage from './pages/ProfilePage'
import NotFound from './pages/NotFound'
import ProductListPage from './pages/ProductListPage'


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/verify' element={<VerifyPage />} />
        <Route path='/cart' element={<CartListPage />} />
        <Route path='/product/:productID' element={<ProductPage />} />
        <Route path='/products' element={<ProductListPage />} />
        <Route path='/profile' element={<ProfilePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App