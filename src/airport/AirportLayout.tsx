import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownRight, ChevronDown, Globe2, Menu, Plane, Search, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { announcements, airportCity, airportCode, airportName, airportTagline } from './data'

const navigation = [
  { label: 'Flights', links: [['Departures', '/flights/departures'], ['Arrivals', '/flights/arrivals'], ['Flight board', '/flight-board']] },
  { label: 'Airlines', href: '/airlines' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Terminal guide', href: '/terminal' },
  { label: 'Services', href: '/services' },
  { label: 'Plan your trip', links: [['Parking', '/parking'], ['Ground transport', '/transport'], ['Travel information', '/travel-info'], ['Shopping & dining', '/shops-dining']] },
]

function AnnouncementBar() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => setActiveIndex((index) => (index + 1) % announcements.length), 7000)
    return () => window.clearInterval(timer)
  }, [paused])
  const announcement = announcements[activeIndex]
  return (
    <div className="announcement-bar" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <span className="announcement-kicker"><i /> AIRPORT UPDATE</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={announcement.id} className="announcement-content" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -7 }} transition={{ duration: .22 }}>
          <Link to="/announcements">{announcement.title}</Link><span>{announcement.date}</span>
        </motion.div>
      </AnimatePresence>
      <Link to="/announcements" className="announcement-link">All notices <ArrowDownRight size={14} /></Link>
    </div>
  )
}

function Brand() {
  return (
    <Link className="airport-brand" to="/" aria-label={`${airportName} home`}>
      <span className="brand-mark" aria-hidden="true">
        <span className="brand-core"><Plane size={17} fill="currentColor" /></span>
        <span className="brand-orbit"><i /></span>
      </span>
      <span className="brand-copy"><strong>AEROVIA</strong><small>INTERNATIONAL AIRPORT</small></span>
    </Link>
  )
}

function SiteHeader() {
  const location = useLocation()
  return <SiteHeaderContents key={location.pathname} />
}

function readLanguagePreference() {
  try {
    return localStorage.getItem('aurelia:language') || 'EN'
  } catch (error) {
    console.error('Could not read the saved language preference.', error)
    return 'EN'
  }
}

function SiteHeaderContents() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [language, setLanguage] = useState(readLanguagePreference)
  const [languageOpen, setLanguageOpen] = useState(false)
  const navigate = useNavigate()
  const selectLanguage = (value: string) => {
    setLanguage(value)
    setLanguageOpen(false)
    try {
      localStorage.setItem('aurelia:language', value)
    } catch (error) {
      console.error('Could not save the language preference.', error)
    }
  }
  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          {navigation.map((item) => item.href
            ? <NavLink key={item.label} to={item.href}>{item.label}</NavLink>
            : <div className="nav-dropdown" key={item.label}>
              <button className={openMenu === item.label ? 'nav-dropdown-trigger active' : 'nav-dropdown-trigger'} aria-expanded={openMenu === item.label} onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}>{item.label}<ChevronDown size={14} /></button>
              <AnimatePresence>
                {openMenu === item.label && <motion.div className="dropdown-panel" initial={{ opacity: 0, y: 8, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: .98 }} transition={{ duration: .18 }}>
                  {item.links?.map(([label, href]) => <Link key={href} to={href} onClick={() => setOpenMenu(null)}>{label}<ChevronDown size={13} /></Link>)}
                </motion.div>}
              </AnimatePresence>
            </div>)}
        </nav>
        <div className="header-actions">
          <div className="language-wrap">
            <button className="language-button" aria-label="Choose language" aria-expanded={languageOpen} onClick={() => setLanguageOpen(!languageOpen)}><Globe2 size={15} />{language}<ChevronDown size={13} /></button>
            <AnimatePresence>
              {languageOpen && <motion.div className="language-menu" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}>
                {['EN', 'ES', 'FR', 'AR'].map((option) => <button key={option} onClick={() => selectLanguage(option)}>{option}{language === option && <span>Selected</span>}</button>)}
                <small>Preference is local; page content remains in English for this demo.</small>
              </motion.div>}
            </AnimatePresence>
          </div>
          <button className="header-search" aria-label="Search flights" onClick={() => navigate('/flights/departures')}><Search size={18} /></button>
          <Link className="account-link" to="/account">My trips <span>↗</span></Link>
          <button className="mobile-toggle" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button>
        </div>
      </div>
      <AnimatePresence>
        {mobileOpen && <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .25 }}>
          <Link to="/">Home</Link><Link to="/flights/departures">Departures</Link><Link to="/flights/arrivals">Arrivals</Link><Link to="/flight-board">Flight board</Link><Link to="/airlines">Airlines</Link><Link to="/destinations">Destinations</Link><Link to="/terminal">Terminal guide</Link><Link to="/services">Airport services</Link><Link to="/shops-dining">Shopping & dining</Link><Link to="/parking">Parking</Link><Link to="/transport">Ground transport</Link><Link to="/travel-info">Travel information</Link><Link to="/account">My trips</Link>
        </motion.nav>}
      </AnimatePresence>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand"><Brand /><p>{airportTagline}</p><small>Fictional airport demonstration · {airportCity} ({airportCode})</small></div>
        <div className="footer-group"><strong>Plan your journey</strong><Link to="/flights/departures">Flight information</Link><Link to="/destinations">Destinations</Link><Link to="/terminal">Terminal guide</Link><Link to="/travel-info">Travel information</Link></div>
        <div className="footer-group"><strong>At the airport</strong><Link to="/services">Passenger services</Link><Link to="/shops-dining">Shopping & dining</Link><Link to="/parking">Parking</Link><Link to="/transport">Ground transport</Link></div>
        <div className="footer-group"><strong>Need a hand?</strong><Link to="/announcements">Airport updates</Link><Link to="/contact">Contact & feedback</Link><Link to="/account">Saved trips</Link><Link to="/admin">Demo admin</Link></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Aerovia International Airport · Frontend demonstration</span><span>Sample schedules and services are not operational information.</span></div>
    </footer>
  )
}

function RouteTransition() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={location.pathname} className="route-stage" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .3, ease: 'easeOut' }}>
        <Outlet />
      </motion.div>
    </AnimatePresence>
  )
}

export default function AirportLayout() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <RouteTransition />
      <SiteFooter />
    </>
  )
}
