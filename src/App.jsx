import { Routes, Route, NavLink, useLocation } from 'react-router-dom'
import Plan from './pages/Plan'
import Wills from './pages/Wills'
import Documents from './pages/Documents'
import Memorial from './pages/Memorial'

const navStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 0,
  background: '#0f2744',
  padding: '0 24px',
  borderBottom: '1px solid rgba(255,255,255,0.1)',
  position: 'sticky',
  top: 0,
  zIndex: 100,
}

const linkBase = {
  padding: '14px 20px',
  fontSize: 13,
  fontWeight: 500,
  color: 'rgba(255,255,255,0.55)',
  textDecoration: 'none',
  borderBottom: '2px solid transparent',
  transition: 'all 0.2s',
  letterSpacing: '0.3px',
}

const linkActive = {
  ...linkBase,
  color: 'white',
  borderBottom: '2px solid #48bb78',
}

export default function App() {
  return (
    <div style={{ maxWidth: 920, margin: '0 auto', background: 'white', minHeight: '100vh', boxShadow: '0 0 40px rgba(0,0,0,0.06)' }}>
      <nav style={navStyle} className="no-print">
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, color: 'rgba(255,255,255,0.4)', marginRight: 24, fontWeight: 300, letterSpacing: 0.5 }}>
          Nunn Family
        </div>
        <NavLink to="/" end style={({ isActive }) => isActive ? linkActive : linkBase}>
          Plan & Checklist
        </NavLink>
        <NavLink to="/wills" style={({ isActive }) => isActive ? linkActive : linkBase}>
          Wills
        </NavLink>
        <NavLink to="/documents" style={({ isActive }) => isActive ? linkActive : linkBase}>
          {'\uD83D\uDCC1'} Docs
        </NavLink>
        {/* <NavLink to="/memorial" style={({ isActive }) => isActive ? linkActive : linkBase}>
          Memorial
        </NavLink> */}
      </nav>
      <Routes>
        <Route path="/" element={<Plan />} />
        <Route path="/wills" element={<Wills />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/memorial" element={<Memorial />} />
      </Routes>
    </div>
  )
}
