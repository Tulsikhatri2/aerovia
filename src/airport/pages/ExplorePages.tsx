import { lazy, Suspense, useState } from 'react'
import { ArrowRight, ArrowUpRight, Globe2, MapPin, Search, Users } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { AirportImage, PageHeading } from '../components'
import { airportCode, destinations } from '../data'
import type { Facility } from '../types'
import { savedFlightActions, useAppDispatch, useAppSelector } from '../../store'

const AirportMap = lazy(() => import('../TerminalMap'))

export function AirlinesPage() {
  const [query, setQuery] = useState('')
  const airlines = useAppSelector((state) => state.airlines.items)
  const matches = airlines.filter((airline) => `${airline.name} ${airline.code} ${airline.country}`.toLowerCase().includes(query.toLowerCase().trim()))
  return (
    <main className="page-shell airport-page">
      <PageHeading eyebrow="OUR AIRLINE PARTNERS" title="The world meets here." description="Explore the sample carriers operating at Aerovia International Airport. Airline details are for demonstration only." />
      <label className="directory-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search airlines, countries, or codes" aria-label="Search airlines" /></label>
      <div className="airline-directory">{matches.map((airline, index) => <Link className="airline-directory-card" to={`/airlines/${airline.code}`} key={airline.code} style={{ animationDelay: `${index * 35}ms` }}><span className="airline-large-mark">{airline.code.slice(0, 1)}</span><div><small>{airline.country} · {airline.code}</small><h2>{airline.name}</h2><p>Operating from {airline.terminal}</p></div><ArrowUpRight size={19} /></Link>)}</div>
      {matches.length === 0 && <div className="empty-panel"><h3>No matching airlines</h3><p>Try a different search.</p></div>}
      <p className="demo-notice">Sample airline and service information only. Visit the carrier directly for current flight or passenger details.</p>
    </main>
  )
}

export function AirlineDetailsPage() {
  const { code = '' } = useParams()
  const airline = useAppSelector((state) => state.airlines.items.find((item) => item.code.toLowerCase() === code.toLowerCase()))
  const allFlights = useAppSelector((state) => state.flights.items)
  const flights = allFlights.filter((flight) => flight.airlineCode.toLowerCase() === code.toLowerCase()).slice(0, 6)
  if (!airline) return <NotFoundInline title="Airline not found" back="/airlines" />
  return (
    <main className="page-shell airport-page">
      <Link to="/airlines" className="back-link"><ArrowRight size={14} /> All airlines</Link>
      <section className="airline-detail-hero"><span className="airline-hero-mark">{airline.code.slice(0, 1)}</span><div><span className="eyebrow-label">AIRLINE PARTNER · {airline.code}</span><h1>{airline.name}</h1><p>{airline.description}</p></div></section>
      <div className="airline-detail-grid"><article className="info-panel"><span className="eyebrow-label">AT AEROVIA</span><h2>Passenger information</h2><div className="detail-list"><div><small>Country</small><strong>{airline.country}</strong></div><div><small>Operating terminal</small><strong>{airline.terminal}</strong></div><div><small>Sample contact</small><strong>{airline.contact}</strong></div></div><p>For check-in, baggage, and booking questions, contact your airline using its verified official channels.</p><a href={airline.website} target="_blank" rel="noreferrer" className="text-arrow">Visit sample airline site <ArrowUpRight size={16} /></a></article>
        <article className="info-panel"><span className="eyebrow-label">SAMPLE SCHEDULES</span><h2>Flights by {airline.name}</h2>{flights.length ? flights.map((flight) => <Link className="mini-flight-row" key={flight.id} to={`/flights/${flight.id}`}><span>{flight.number}</span><strong>{flight.direction === 'departure' ? flight.destination : flight.origin}</strong><span>{flight.scheduledTime}</span><ArrowUpRight size={14} /></Link>) : <p>No sample flights currently listed for this airline.</p>}<Link className="text-arrow" to="/flights/departures">Search all flights <ArrowRight size={15} /></Link></article></div>
    </main>
  )
}

export function DestinationsPage() {
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('All')
  const [directOnly, setDirectOnly] = useState(false)
  const dispatch = useAppDispatch()
  const saved = useAppSelector((state) => state.savedFlights.destinationIds)
  const regions = ['All', ...new Set(destinations.map((destination) => destination.country))]
  const filtered = destinations.filter((destination) => `${destination.city} ${destination.country} ${destination.code}`.toLowerCase().includes(query.toLowerCase().trim())
    && (region === 'All' || destination.country === region)
    && (!directOnly || destination.direct))
  return (
    <main className="page-shell airport-page">
      <PageHeading eyebrow="ROUTES FROM AEROVIA" title="Where will you go next?" description="Explore sample routes and save destinations to your local demo trip list." />
      <div className="destination-filters"><label className="directory-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search city or country" aria-label="Search destinations" /></label><select value={region} onChange={(event) => setRegion(event.target.value)} aria-label="Filter by country">{regions.map((item) => <option key={item}>{item}</option>)}</select><label className="direct-toggle"><input type="checkbox" checked={directOnly} onChange={(event) => setDirectOnly(event.target.checked)} /> Nonstop routes</label></div>
      <div className="destination-grid destination-directory-grid">{filtered.map((destination) => {
        const isSaved = saved.includes(destination.id)
        return <article className="destination-card" key={destination.id}><Link to={`/destinations/${destination.id}`} className="destination-image"><AirportImage src={destination.image} alt={`${destination.city}, ${destination.country}`} /><span>{destination.code}</span></Link><button className={isSaved ? 'destination-save saved' : 'destination-save'} aria-label={isSaved ? `Remove ${destination.city}` : `Save ${destination.city}`} onClick={() => dispatch(savedFlightActions.toggleSavedDestination(destination.id))}><span>{isSaved ? 'Saved' : 'Save'}</span></button><Link className="destination-info" to={`/destinations/${destination.id}`}><small>{destination.country} · {destination.direct ? 'Nonstop sample route' : 'Connecting sample route'}</small><strong>{destination.city}</strong><span>From {airportCode} <ArrowRight size={14} /></span></Link></article>
      })}</div>
      {filtered.length === 0 && <div className="empty-panel"><h3>No destinations match</h3><p>Change your search or remove a filter.</p></div>}
      <p className="demo-notice">Route availability is illustrative sample data and is not a ticket offer or live schedule.</p>
    </main>
  )
}

export function DestinationDetailsPage() {
  const { destinationId = '' } = useParams()
  const destination = destinations.find((item) => item.id === destinationId)
  const dispatch = useAppDispatch()
  const saved = useAppSelector((state) => state.savedFlights.destinationIds.includes(destinationId))
  const allFlights = useAppSelector((state) => state.flights.items)
  const flights = allFlights.filter((flight) => flight.destination.toLowerCase() === destination?.city.toLowerCase()).slice(0, 5)
  if (!destination) return <NotFoundInline title="Destination not found" back="/destinations" />
  return (
    <main className="destination-detail-page">
      <div className="destination-detail-image"><AirportImage src={destination.image} alt={`${destination.city}, ${destination.country}`} /><span>{destination.code}</span></div>
      <div className="destination-detail-content"><Link to="/destinations" className="back-link"><ArrowRight size={14} /> All destinations</Link><span className="eyebrow-label">A SAMPLE ROUTE FROM {airportCode}</span><h1>{destination.city}<em>, {destination.country}</em></h1><p>{destination.description}</p><div className="destination-facts"><span><Globe2 size={16} /> {destination.country}</span><span><PlaneRoute /> {destination.direct ? 'Nonstop sample route' : 'Connecting sample route'}</span><span><Users size={16} /> {destination.airlines.length} sample carriers</span></div><button className={saved ? 'secondary-button saved-action' : 'primary-button'} onClick={() => dispatch(savedFlightActions.toggleSavedDestination(destination.id))}>{saved ? 'Saved to My trips' : 'Save destination'}</button>
        <div className="destination-sample-flights"><h2>Sample flight options</h2>{flights.length ? flights.map((flight) => <Link className="mini-flight-row" key={flight.id} to={`/flights/${flight.id}`}><span>{flight.number}</span><strong>{flight.airlineName}</strong><span>{flight.scheduledTime}</span><ArrowUpRight size={14} /></Link>) : <p>No sample flights are currently listed.</p>}<small>Flight options are demonstration data only.</small></div>
      </div>
    </main>
  )
}

function PlaneRoute() {
  return <ArrowRight size={15} />
}

const facilityCategories = ['All', 'Check-in', 'Security', 'Immigration', 'Gate', 'Baggage', 'Dining', 'Shopping', 'Lounge', 'Restroom', 'Medical', 'Information', 'ATM']

export function TerminalGuidePage() {
  const [terminal, setTerminal] = useState('T1')
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState('')
  const [routeFrom, setRouteFrom] = useState('')
  const [routeTo, setRouteTo] = useState('')
  const [routeRequested, setRouteRequested] = useState(false)
  const facilities = useAppSelector((state) => state.facilities.items)
  const terminals = useAppSelector((state) => state.terminals.items)
  const terminalFacilities = facilities.filter((facility) => facility.terminal === terminal && (category === 'All' || facility.category === category) && `${facility.name} ${facility.location} ${facility.category}`.toLowerCase().includes(query.toLowerCase().trim()))
  const selected = terminalFacilities.find((facility) => facility.id === selectedId) || terminalFacilities[0]
  const start = facilities.find((facility) => facility.id === routeFrom)
  const end = facilities.find((facility) => facility.id === routeTo)
  const route: [number, number][] | undefined = routeRequested && start && end ? [start.position, end.position] : undefined
  const routeMinutes = start && end ? Math.max(2, Math.round(Math.hypot(start.position[0] - end.position[0], start.position[1] - end.position[1]) / 10)) : 0
  const selectFacility = (facility: Facility) => setSelectedId(facility.id)
  return (
    <main className="page-shell airport-page terminal-guide-page">
      <PageHeading eyebrow="AEROVIA AIRPORT / TERMINAL GUIDE" title="Find your way, at your pace." description="Explore an interactive schematic of sample terminal facilities. It is not a live indoor map or a navigation service." />
      <div className="terminal-tabs" role="tablist" aria-label="Choose terminal">{terminals.map((item) => <button key={item.id} role="tab" className={terminal === item.id ? 'active' : ''} aria-selected={terminal === item.id} onClick={() => { setTerminal(item.id); setSelectedId(''); setRouteFrom(''); setRouteTo(''); setRouteRequested(false) }}><span>{item.id}</span>{item.name}</button>)}</div>
      <div className="terminal-overview"><div><span className="eyebrow-label">{terminals.find((item) => item.id === terminal)?.concourse}</span><h2>{terminals.find((item) => item.id === terminal)?.name}</h2><p>{terminals.find((item) => item.id === terminal)?.description}</p></div><div className="terminal-overview-stat"><strong>{terminals.find((item) => item.id === terminal)?.gates}</strong><small>Sample gate range</small></div><div className="terminal-overview-stat"><strong>{terminals.find((item) => item.id === terminal)?.checkIn}</strong><small>Sample check-in area</small></div></div>
      <div className="terminal-map-layout">
        <section className="map-panel"><div className="map-panel-heading"><div><span className="eyebrow-label">SCHEMATIC MAP</span><h2>Explore the terminal</h2></div><label className="map-search"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a facility" aria-label="Search terminal facilities" /></label></div><div className="map-category-filter">{facilityCategories.map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div><Suspense fallback={<div className="airport-map map-loading">Loading schematic map…</div>}><AirportMap facilities={terminalFacilities} selectedId={selected?.id} onSelect={selectFacility} route={route} /></Suspense><div className="map-facility-list" aria-label="Terminal facilities">{terminalFacilities.map((facility) => <button key={facility.id} className={selected?.id === facility.id ? 'active' : ''} onClick={() => selectFacility(facility)}><MapPin size={14} /><span>{facility.name}</span><small>{facility.location}</small></button>)}</div></section>
        <aside className="map-side-panel"><span className="eyebrow-label">LOCATION DETAILS</span>{selected ? <><div className="facility-icon-large"><MapPin size={22} /></div><h2>{selected.name}</h2><span className="facility-category-label">{selected.category} · {selected.terminal}</span><p>{selected.description}</p><div className="detail-list"><div><small>Location</small><strong>{selected.location}</strong></div><div><small>Hours</small><strong>{selected.hours}</strong></div></div></> : <p>No facilities match this filter. Select another category.</p>}
          <div className="wayfinding-tools"><span className="eyebrow-label">ILLUSTRATIVE DIRECTIONS</span><label>From<select value={routeFrom} onChange={(event) => setRouteFrom(event.target.value)}><option value="">Choose a starting point</option>{facilities.filter((item) => item.terminal === terminal).map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label>To<select value={routeTo} onChange={(event) => setRouteTo(event.target.value)}><option value="">Choose a destination</option>{facilities.filter((item) => item.terminal === terminal).map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><button className="secondary-button" disabled={!start || !end} onClick={() => setRouteRequested(true)}>Show sample route <ArrowRight size={14} /></button>{routeRequested && start && end && <p className="route-result">Illustrative walk: about {routeMinutes} minutes. Follow airport signs for operational directions.</p>}</div>
        </aside>
      </div>
      <p className="demo-notice">Facility markers, routes, and walking times are sample airport data and should not be used for real-world wayfinding.</p>
    </main>
  )
}

function NotFoundInline({ title, back }: { title: string; back: string }) {
  return <main className="page-shell"><div className="empty-panel"><h2>{title}</h2><Link className="primary-button" to={back}>Return to directory <ArrowRight size={15} /></Link></div></main>
}
