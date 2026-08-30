import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'

// PERF ISSUE (code-splitting demo):
// Every page below is imported eagerly, right here at the top of the
// file. That means Reports (recharts) and Admin (lodash) ship in the
// SAME JavaScript file as Home, even for a visitor who only ever opens
// Home and never clicks anywhere else.
//
//   import Home from './pages/Home'
//   import Dashboard from './pages/Dashboard'
//   import Reports from './pages/Reports'
//   import Admin from './pages/Admin'
//
// This is the line to change during the live demo.
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Reports from './pages/Reports'
import Admin from './pages/Admin'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
    </div>
  )
}
