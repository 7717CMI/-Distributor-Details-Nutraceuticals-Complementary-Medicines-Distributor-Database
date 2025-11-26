import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Sidebar, MobileNavbar } from './components/sidebar'
import { CustomersPage } from './pages/CustomersPage'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        {/* Branding with Logo in top left */}
        <div className="logo-container fixed top-0 left-0 z-[60]">
          <img 
            src="/logo.png" 
            alt="COHERENT MARKET INSIGHTS"
            style={{ height: '45px', width: 'auto' }}
          />
        </div>
        <MobileNavbar />
        <Sidebar />
        <div className="min-h-screen transition-all duration-300 lg:ml-[280px]">
          <div className="p-8 pt-20">
            <Routes>
              <Route path="/" element={<Navigate to="/customers" replace />} />
              <Route path="/customers" element={<CustomersPage />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App

