import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/common/Header'
import Sidebar from '../components/common/Sidebar'

const MainLayout = () => {

    const [hamBurger, setHamburger] = useState(false)

    const toggleHamburger = () => {
        setHamburger(!hamBurger)
    }
    const closeSidebar = () => {
        setHamburger(false)
    }
  return (
    <div className="min-h-screen bg-[#090909]">
      <Header onMenuClick = {toggleHamburger} />
      <div className='flex'>
        <Sidebar isOpen= {hamBurger} onClose= {closeSidebar} />
        <main className='flex-1 min-w-0'>
            <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
