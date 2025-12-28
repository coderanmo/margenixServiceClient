import React, { useEffect } from 'react'
import Header from './Header'
import { Outlet, useNavigate } from 'react-router'
import Footer from './Footer'
import { useSelector } from 'react-redux'

export default function Layout() {
  let users=useSelector((store)=>store.user.user)
  let navigate=useNavigate()
  useEffect(()=>{
     if(users==null || users=='' || users==undefined)
     {
      navigate('/')
     }
     else{
      navigate('/services')
     }
  },[users])

  return (
    <div>
        <Header/>
        <Outlet/>
        <Footer/>
    </div>
  )
}
