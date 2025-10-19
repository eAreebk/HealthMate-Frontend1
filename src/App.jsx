import { Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import UploadReport from './pages/UploadReport'
import AddVitals from './pages/AddVitals'
import ViewReport from './pages/ViewReport'
import Timeline from './pages/Timeline'
import PrivateRoute from './components/PrivateRoute'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userName = localStorage.getItem('userName')
    if (token && userName) {
      setUser({ token, name: userName })
    }
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register setUser={setUser} />} />
        <Route path="/dashboard" element={
          <PrivateRoute user={user}>
            <Dashboard />
          </PrivateRoute>
        } />
        <Route path="/upload" element={
          <PrivateRoute user={user}>
            <UploadReport />
          </PrivateRoute>
        } />
        <Route path="/vitals" element={
          <PrivateRoute user={user}>
            <AddVitals />
          </PrivateRoute>
        } />
        <Route path="/report/:id" element={
          <PrivateRoute user={user}>
            <ViewReport />
          </PrivateRoute>
        } />
        <Route path="/timeline" element={
          <PrivateRoute user={user}>
            <Timeline />
          </PrivateRoute>
        } />
      </Routes>
    </div>
  )
}

export default App