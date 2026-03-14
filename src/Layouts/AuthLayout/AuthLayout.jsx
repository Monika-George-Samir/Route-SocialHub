import React from 'react'
import { Outlet } from 'react-router-dom'
import Footer from './../../components/Layout/Footer/Footer';
import Navbar from '../../components/Layout/Navbar/Navbar';

export default function AuthLayout() {
  return (
    <>
    <Navbar />
    <Outlet />
    {/* <Footer /> */}
    </>
  )
}
