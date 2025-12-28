
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './common/Layout'
import Login from './Login'
import Register from './Register'
import Services from './pages/services/Services'
import { Provider } from 'react-redux'
import { store } from './redux/store/store'
import Cart from './pages/cart/Cart'
import Checkout from './pages/cart/CheckOut'
import Home from './pages/home/Home'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Home/>} />
          <Route path='/services' element={<Services />} />
           <Route path='/cart' element={<Cart/>}/>
           <Route path='/check-out' element={<Checkout/>}/>
        </Route>
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Routes>
    </BrowserRouter>
  </Provider>
)
