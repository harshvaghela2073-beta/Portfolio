import { Link, useLocation } from 'react-router-dom'

const TopBar = () => {
  const location = useLocation()
  const navLinks = [
    { name: 'About', path: '/about', sectionId: 'about' },
    { name: 'Journey', path: '/journey', sectionId: 'journey' },
    { name: 'Skills', path: '/skills', sectionId: 'skills' },
    { name: 'Services', path: '/services', sectionId: 'services' },
    { name: 'Contact', path: '/contact', sectionId: 'contact' },
  ]

  const handleNavClick = (e, link) => {
    if (location.pathname === '/') {
      e.preventDefault()
      const section = document.getElementById(link.sectionId)
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  const handleLogoClick = (e) => {
    if (location.pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link
            to="/"
            onClick={handleLogoClick}
            className="text-2xl font-bold text-gray-900 no-underline hover:text-gray-700"
          >
            Harsh Vaghela
          </Link>

          <ul className="flex gap-8 list-none">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={location.pathname === '/' ? '#' : link.path}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`text-base no-underline transition-colors ${
                    location.pathname === link.path
                      ? 'text-gray-900 font-semibold'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <div className="h-20" />
    </>
  )
}

export default TopBar
