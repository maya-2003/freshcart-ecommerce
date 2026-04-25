import React, { useContext } from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../../Components/Footer/Footer'
import { authContext } from '../../Contexts/AuthContext'
import LoadingScreen from '../../Components/LoadingScreen/LoadingScreen'

export default function Layout() {
  const { isLoading } = useContext(authContext)
  return (
    <div className="min-h-screen flex flex-col relative z-0">
      {isLoading ?
        <LoadingScreen /> :
        <>
          <Navbar />
          <main className='flex-grow container py-12 animate-fade-in'>
            <Outlet />
          </main>
        </>
      }
      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  )
}
