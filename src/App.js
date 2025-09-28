import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import VvdNavBar from './pages/VvdNavBar'
import VvdHome from './pages/VvdHome'
import VvdAbout from './pages/VvdAbout'
import VvdContact from './pages/VvdContact'
import VvdProduct from './pages/VvdProduct'
import VvdProductDetail from './pages/VvdProductDetail'
import VvdNotFound from './pages/VvdNotFound'
import VvdUsers from './pages/VvdUser'  
import VvdUserAdd from './pages/VvdUserAdd'
import VvdUserEdit from './pages/VvdEditUser' 
import VvdCategories from './pages/VvdCategories'
import VvdRegister from './pages/VvdRegister'

export default function App() {
  return (
    <div className='container border'>
        <hr/>
        <BrowserRouter>
            <VvdNavBar/>
            <Routes>
                <Route path='/' element={<VvdHome />} />
                <Route path='/about' element={<VvdAbout />} />
                <Route path='/contact' element={<VvdContact />} />

                {/* Nested route  */}
                <Route path='/products' element={<VvdProduct />} >
                  <Route path=":id" element={<VvdProductDetail />} />
                </Route>

                <Route path='/users' element={<VvdUsers />} />
                <Route path='/users/add' element={<VvdUserAdd />} />
                <Route path='/users/edit/:id' element={<VvdUserEdit />} />

                <Route path='/categories' element={<VvdCategories />} />

                {/* Form đăng ký */}
                <Route path='/register' element={<VvdRegister />} />

                {/* 404 page */}
                <Route path='*' element={<VvdNotFound />} />
            </Routes>
        </BrowserRouter>
    </div>
  )
}
