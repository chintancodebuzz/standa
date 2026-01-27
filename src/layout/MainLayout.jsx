"use client"

import { useState, useEffect, useRef } from "react"
import { useLocation } from "react-router-dom"
import Sidebar from "../components/layout/Sidebar"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import { Outlet } from "react-router-dom"
import { SIDEBAR_MENUS } from "../data/menuData"

export default function MainLayout() {
  const [activeMenu, setActiveMenu] = useState("products")
  const location = useLocation()

  // ✅ OUTLET REF (IMPORTANT)
  const outletRef = useRef(null)

  // Update active menu based on current route
  useEffect(() => {
    const path = location.pathname

    if (path.startsWith("/products") || path === "/") {
      setActiveMenu("products")
    } else if (path.startsWith("/support")) {
      setActiveMenu("support")
    } else if (path.startsWith("/company")) {
      setActiveMenu("company")
    } else if (path.startsWith("/contacts")) {
      setActiveMenu("contacts")
    } else if (path.startsWith("/trades")) {
      setActiveMenu("trades")
    }
  }, [location])

  // Get sidebar items based on active menu
  const sidebarItems = SIDEBAR_MENUS[activeMenu] || []

  return (
    <div className="flex flex-col min-h-screen">
      {/* Fixed Header */}
      <Header activeMenu={activeMenu} />

      {/* Main Flex Container: Sidebar + Content */}
      <div className="flex flex-1 overflow-hidden bg-white py-4">
        {/* Sidebar gets outletRef */}
        <Sidebar items={sidebarItems} activeMenu={activeMenu} outletRef={outletRef} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden bg-white">
          <main
            ref={outletRef} // ✅ THIS CONTROLS RESIZE LINE HEIGHT
            className="flex-1 overflow-y-auto bg-white main-scrollbar"
          >
            <Outlet />
          </main>
        </div>
      </div>

      {/* Full-Screen Footer */}
      <Footer />
    </div>
  )
}
