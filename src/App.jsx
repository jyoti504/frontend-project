
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Nav from './component/Nav'
import Sidebar from './component/Sidebar.jsx'
import SubNav from './component/SubNav.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Affiliate from './pages/Affilite.jsx'
import Consultation from './pages/Consulation.jsx'
import Patients from './pages/Patients.jsx'
import DoctorSchedule from './pages/DoctorShedule.jsx'
import Appointments from './pages/Appintments.jsx'
import Wallet from './pages/Wallet.jsx'
import Chat from './pages/Cart.jsx'
import RefrralTool from './pages/RefrralTool.jsx'
import EarningHistory from './pages/EarningHistory.jsx'
import Breadcrumb from './component/Breadcrumb.jsx'

const App = () => {
  return (
    <Router>
      <div className="h-screen flex flex-col m-">
        {/* Navbar + SubNav */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow">
          <Nav />
          <Breadcrumb />
          <SubNav />
        </div>
        <div className="flex flex-1 pt-28">
          {/* Sidebar */}
          <div className="w-64 fixed top-28 left-0 bottom-0 bg-white shadow overflow-y-auto">
            <Sidebar />
          </div>
          <div className="flex-1 ml-64 bg-gray-50 p-6 ">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/affiliate" element={<Affiliate />} />
              <Route path="/consultation" element={<Consultation />} />
              <Route path="/patients" element={<Patients />} />
              <Route path="/doctor-schedule" element={<DoctorSchedule />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/wallet" element={<Wallet />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/refrraltool" element={<RefrralTool />} />
              <Route path="/earningHistory" element={<EarningHistory />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  )
}

export default App


