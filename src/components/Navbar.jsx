import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navLinks = [
  { label: 'Job Bootcamp', to: '/courses' },
  { label: 'IT Certifications', to: '/courses' },
  { label: 'About Us', to: '/about' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-md bg-ninja-orange flex items-center justify-center text-white font-bold">
            CN
          </span>
          <span className="text-lg font-bold text-ninja-navy">coding ninjas</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className="text-sm font-medium text-gray-600 hover:text-ninja-navy transition-colors"
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:block">
          <button className="bg-ninja-orange hover:bg-ninja-orangeHover text-white text-sm font-semibold px-5 py-2 rounded-md transition-colors">
            Login
          </button>
        </div>

        <button
          className="md:hidden text-ninja-navy"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden px-5 pb-4 flex flex-col gap-3 border-t border-gray-100">
          {navLinks.map((link) => (
            <NavLink key={link.label} to={link.to} className="text-sm font-medium text-gray-600 py-1">
              {link.label}
            </NavLink>
          ))}
          <button className="bg-ninja-orange text-white text-sm font-semibold px-5 py-2 rounded-md mt-1">
            Login
          </button>
        </div>
      )}
    </header>
  )
}
