import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, ArrowUpRight, ArrowUpRightFromCircle, Clock3, Luggage, MapPin, Plane, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AirportAddress, AirportImage, FlightSearch, FilteredFlightList, PageHeading } from '../components'
import { airportCity, airportCode, airportName, announcements, destinations, demoNotice, terminals } from '../data'
import { useAppDispatch, useAppSelector, savedFlightActions } from '../../store'

function DestinationPreview() {
  const dispatch = useAppDispatch()
  const saved = useAppSelector((state) => state.savedFlights.destinationIds)
  return (
    <div className="destination-grid">
      {destinations.slice(0, 4).map((destination, index) => {
        const isSaved = saved.includes(destination.id)
        return (
          <motion.article className="destination-card" key={destination.id} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .45, delay: index * .07 }} whileHover={{ y: -7, rotateX: 1.5 }}>
            <Link to={`/destinations/${destination.id}`} className="destination-image">
              <AirportImage src={destination.image} alt={`${destination.city}, ${destination.country}`} />
              <span>{destination.code}</span>
            </Link>
            <button className={isSaved ? 'destination-save saved' : 'destination-save'} aria-label={isSaved ? `Remove ${destination.city} from saved destinations` : `Save ${destination.city}`} onClick={() => dispatch(savedFlightActions.toggleSavedDestination(destination.id))}><Sparkles size={15} fill={isSaved ? 'currentColor' : 'none'} /></button>
            <Link className="destination-info" to={`/destinations/${destination.id}`}><small>{destination.country}</small><strong>{destination.city}</strong><span>Explore destination <ArrowUpRight size={14} /></span></Link>
          </motion.article>
        )
      })}
    </div>
  )
}

export default function HomePage() {
  const [flightTab, setFlightTab] = useState<'departure' | 'arrival'>('departure')
  const activeFlights = useAppSelector((state) => state.flights.items)
  const airlines = useAppSelector((state) => state.airlines.items)
  const featured = announcements.slice(0, 3)
  return (
    <main>
      <section className="airport-hero">
        <div className="hero-photo" />
        <div className="hero-copy-wrap">
          <motion.div className="hero-airport-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
            <AirportAddress />
            <span className="eyebrow-label">AEROVIA INTERNATIONAL AIRPORT</span>
            <h1>Your journey<br /><em>begins here.</em></h1>
            <p>Considered details. Calm spaces. Thoughtful connections to wherever life takes you next.</p>
            <div className="hero-actions">
              <Link className="primary-button" to="/terminal">Explore the airport <ArrowRight size={17} /></Link>
              <Link className="hero-secondary-link" to="/flight-board">View flight board <ArrowUpRight size={16} /></Link>
            </div>
          </motion.div>
          <motion.div className="hero-flight-object" initial={{ opacity: 0, scale: .72, rotateY: -24, rotateX: 14 }} animate={{ opacity: 1, scale: 1, rotateY: 0, rotateX: 0 }} transition={{ duration: 1.15, delay: .18, ease: 'easeOut' }}>
            <div className="hero-globe">
              <div className="globe-latitude" />
              <div className="globe-longitude" />
              <motion.div className="hero-orbit" animate={{ rotateZ: 360 }} transition={{ duration: 14, ease: 'linear', repeat: Infinity }}>
                <span className="orbit-plane"><Plane size={27} fill="currentColor" /></span>
              </motion.div>
              <motion.div
                className="globe-core airport-mark-orb"
                aria-hidden="true"
              >
                <motion.div
                  className="globe-mark-plane"
                  animate={{ y: [0, -5, 0], rotateZ: [-3, 3, -3] }}
                  transition={{ duration: 5.2, ease: 'easeInOut', repeat: Infinity }}
                >
                  <svg className="globe-mark-plane-svg" viewBox="0 0 120 120" aria-hidden="true">
                    <defs>
                      <linearGradient id="plane-gold" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#fff0b0" />
                        <stop offset=".48" stopColor="#e8c86f" />
                        <stop offset="1" stopColor="#9b7930" />
                      </linearGradient>
                    </defs>
                    <path d="M60 7c-6 0-9 5-9 11v27L16 65c-4 2-6 7-5 12l1 7 39-10v20l-12 13v6l21-5 21 5v-6L69 94V74l39 10 1-7c1-5-1-10-5-12L69 45V18c0-6-3-11-9-11Z" fill="url(#plane-gold)" stroke="#fff0b0" strokeWidth="1.5" strokeLinejoin="round" />
                    <path d="M60 17v79M19 72l31-8m51 8-31-8" fill="none" stroke="rgba(255,246,211,.55)" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                </motion.div>
              </motion.div>
            </div>
            <div className="hero-flight-caption"><span>THE WORLD, IN REACH</span><strong>One airport. A thousand new stories.</strong></div>
          </motion.div>
        </div>
        <div className="hero-bottom-line"><span>ARRIVE CURIOUS. LEAVE INSPIRED.</span><span>SCROLL TO EXPLORE <ArrowDownRight size={14} /></span></div>
      </section>

      <section className="flight-search-section">
        <div className="flight-search-intro"><span className="eyebrow-label">START WITH THE DETAILS</span><h2>Make your next move.</h2><p>Search our sample schedules by flight, airline, city, or travel date.</p></div>
        <FlightSearch />
      </section>

      <section className="section-container flight-preview-section">
        <div className="section-title-row"><PageHeading level={2} eyebrow="THE FLIGHT BOARD" title="Travel with a little more certainty." description="Sample schedules for planning practice. Always confirm your flight with your airline." /><Link className="section-link" to="/flight-board">Open flight board <ArrowRight size={16} /></Link></div>
        <div className="flight-preview-tabs" role="tablist" aria-label="Flight preview">
          <button role="tab" className={flightTab === 'departure' ? 'active' : ''} onClick={() => setFlightTab('departure')} aria-selected={flightTab === 'departure'}><Plane size={15} /> Departures</button>
          <button role="tab" className={flightTab === 'arrival' ? 'active' : ''} onClick={() => setFlightTab('arrival')} aria-selected={flightTab === 'arrival'}><Plane size={15} /> Arrivals</button>
        </div>
        <FilteredFlightList direction={flightTab} limit={4} />
        <div className="demo-notice"><Clock3 size={15} /> {demoNotice}</div>
      </section>

      <section className="destination-section">
        <div className="section-container">
          <div className="section-title-row"><PageHeading level={2} eyebrow="GO A LITTLE FURTHER" title="A few places to dream about." description="Nonstop and connecting routes shown for this airport demonstration." /><Link className="section-link" to="/destinations">All destinations <ArrowRight size={16} /></Link></div>
          <DestinationPreview />
        </div>
      </section>

      <section className="section-container airline-preview-section">
        <div className="airline-callout">
          <div><span className="eyebrow-label">CONNECTED BY 12 SAMPLE AIRLINES</span><h2>Good journeys are shared.</h2><p>Find the carrier, terminal, and sample services that fit your next trip.</p><Link to="/airlines" className="text-arrow">Meet our airline partners <ArrowRight size={16} /></Link></div>
          <div className="airline-chip-grid">{airlines.slice(0, 6).map((airline) => <Link to={`/airlines/${airline.code}`} className="airline-chip" key={airline.code}><span>{airline.code.slice(0, 1)}</span><strong>{airline.name}</strong><small>{airline.code}</small></Link>)}</div>
        </div>
      </section>

      <section className="section-container airport-highlights">
        <div className="section-title-row"><PageHeading level={2} eyebrow="A LITTLE MORE ROOM TO BREATHE" title="Find your place before takeoff." description="Explore sample spaces and passenger services across our three terminals." /><Link className="section-link" to="/services">All airport services <ArrowRight size={16} /></Link></div>
        <div className="highlight-grid">
          <Link className="highlight-card highlight-terminal" to="/terminal"><span>01 / FIND YOUR WAY</span><MapPin size={24} /><h3>Terminal guide</h3><p>Discover check-in, gates, lounges, and more.</p><ArrowUpRight size={18} /></Link>
          <Link className="highlight-card highlight-dining" to="/shops-dining"><span>02 / TAKE A MOMENT</span><Luggage size={24} /><h3>Eat, shop, unwind.</h3><p>Browse sample dining, shopping, and quiet spaces.</p><ArrowUpRight size={18} /></Link>
          <Link className="highlight-card highlight-transport" to="/transport"><span>03 / KEEP MOVING</span><ArrowUpRightFromCircle size={24} /><h3>Beyond the terminal</h3><p>Compare illustrative routes into Aurelia Bay.</p><ArrowUpRight size={18} /></Link>
        </div>
      </section>

      <section className="terminal-strip">
        <div className="section-container terminal-strip-inner">
          <div><span className="eyebrow-label">THREE TERMINALS. ONE WELCOME.</span><h2>Space for every kind of journey.</h2><p>Explore a terminal overview, check-in ranges, and concourses. These locations are illustrative.</p></div>
          <div className="terminal-mini-grid">{terminals.map((terminal) => <Link to="/terminal" key={terminal.id}><span>{terminal.id}</span><strong>{terminal.name}</strong><small>{terminal.concourse}</small><ArrowUpRight size={16} /></Link>)}</div>
        </div>
      </section>

      <section className="section-container announcement-preview-section">
        <div className="section-title-row"><PageHeading level={2} eyebrow="FROM AEROVIA" title="Good to know before you go." description="Sample airport notices and practical travel reminders." /><Link className="section-link" to="/announcements">All announcements <ArrowRight size={16} /></Link></div>
        <div className="announcement-cards">{featured.map((announcement, index) => <motion.article key={announcement.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }}><span className={`priority-mark priority-${announcement.priority.toLowerCase().replaceAll(' ', '-')}`}>{announcement.priority}</span><small>{announcement.category} · {announcement.date}</small><h3>{announcement.title}</h3><p>{announcement.description}</p><Link to="/announcements">Read notice <ArrowRight size={14} /></Link></motion.article>)}</div>
        <div className="home-demo-note">{demoNotice} · Flight count preview: {activeFlights.length} sample schedules</div>
      </section>

      <section className="home-contact-band"><div><span className="eyebrow-label">HERE WHEN YOU NEED US</span><h2>A little help goes a long way.</h2><p>Find general passenger support, lost property information, and feedback options.</p></div><Link to="/contact" className="primary-button">Get in touch <ArrowUpRight size={16} /></Link></section>
      <span className="sr-only">{airportName} serves {airportCity} ({airportCode}).</span>
    </main>
  )
}
