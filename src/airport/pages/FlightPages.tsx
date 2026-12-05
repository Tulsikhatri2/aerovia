import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, BellRing, Bookmark, Clock3, Plane, RefreshCw, ShieldCheck } from 'lucide-react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { PageHeading, StatusBadge } from '../components'
import { airportCity, airportCode, demoNotice, flightStatuses } from '../data'
import type { Flight, FlightDirection } from '../types'
import { flightActions, savedFlightActions, useAppDispatch, useAppSelector } from '../../store'

function FlightFilters({ direction }: { direction: FlightDirection }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const flights = useAppSelector((state) => state.flights.items)
  const airlines = useAppSelector((state) => state.airlines.items)
  const terminals = useAppSelector((state) => state.terminals.items)
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [airline, setAirline] = useState('')
  const [terminal, setTerminal] = useState('')
  const [status, setStatus] = useState('')
  const [date, setDate] = useState(searchParams.get('date') || '')
  const [sort, setSort] = useState('time')
  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase()
    return flights.filter((flight) => {
      const location = direction === 'departure' ? flight.destination : flight.origin
      return flight.direction === direction
        && (!search || `${flight.number} ${flight.airlineName} ${location} ${flight.origin} ${flight.destination}`.toLowerCase().includes(search))
        && (!airline || flight.airlineCode === airline)
        && (!terminal || flight.terminal === terminal)
        && (!status || flight.status === status)
        && (!date || flight.date === date)
    }).sort((a, b) => sort === 'airline'
      ? a.airlineName.localeCompare(b.airlineName)
      : sort === 'destination'
        ? (direction === 'departure' ? a.destination : a.origin).localeCompare(direction === 'departure' ? b.destination : b.origin)
        : a.scheduledTime.localeCompare(b.scheduledTime))
  }, [airline, date, direction, flights, query, sort, status, terminal])

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    if (date) params.set('date', date)
    setSearchParams(params, { replace: true })
  }

  return (
    <>
      <form className="flight-filter-panel" onSubmit={submit}>
        <label className="filter-search"><span>Search flights</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Flight number, airline, or city" /></label>
        <label><span>Airline</span><select value={airline} onChange={(event) => setAirline(event.target.value)}><option value="">All airlines</option>{airlines.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}</select></label>
        <label><span>Terminal</span><select value={terminal} onChange={(event) => setTerminal(event.target.value)}><option value="">All terminals</option>{terminals.map((item) => <option key={item.id} value={item.id}>{item.id}</option>)}</select></label>
        <label><span>Status</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="">All statuses</option>{flightStatuses.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span>Date</span><input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
        <label><span>Sort by</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="time">Scheduled time</option><option value="airline">Airline</option><option value="destination">{direction === 'departure' ? 'Destination' : 'Origin'}</option></select></label>
        <button className="primary-button filter-submit" type="submit">Update results <ArrowRight size={15} /></button>
      </form>
      <div className="flight-result-summary"><strong>{filtered.length} {direction === 'departure' ? 'departures' : 'arrivals'}</strong><span>Sample schedules · {demoNotice}</span></div>
      {filtered.length ? <div className="flight-table-wrap"><table className="flight-table">
        <thead><tr><th>Flight</th><th>{direction === 'departure' ? 'Destination' : 'Origin'}</th><th>Scheduled</th><th>Terminal / gate</th><th>Status</th><th><span className="sr-only">Save</span></th></tr></thead>
        <tbody>{filtered.map((flight) => <tr key={flight.id}>
          <td><Link to={`/flights/${flight.id}`} className="flight-table-airline"><span className="airline-mark">{flight.airlineCode.slice(0, 1)}</span><span><strong>{flight.number}</strong><small>{flight.airlineName}</small></span></Link></td>
          <td><Link to={`/flights/${flight.id}`}><strong>{direction === 'departure' ? flight.destination : flight.origin}</strong><small>{flight.direction === 'departure' ? airportCode : flight.airlineCode}</small></Link></td>
          <td><Link to={`/flights/${flight.id}`}><strong>{flight.scheduledTime}</strong><small>Est. {flight.estimatedTime}</small></Link></td>
          <td><Link to={`/flights/${flight.id}`}><strong>{flight.terminal} · {flight.gate}</strong><small>{direction === 'departure' ? `Check-in ${flight.checkIn}` : `Baggage belt ${flight.baggage}`}</small></Link></td>
          <td><StatusBadge status={flight.status} /></td>
          <td><SaveFlightButton flightId={flight.id} /></td>
        </tr>)}</tbody>
      </table></div> : <div className="empty-panel"><Plane size={25} /><h3>No matching flights</h3><p>Try broadening your search or removing one of the filters.</p></div>}
    </>
  )
}

function SaveFlightButton({ flightId }: { flightId: string }) {
  const dispatch = useAppDispatch()
  const saved = useAppSelector((state) => state.savedFlights.flightIds.includes(flightId))
  return <button className={saved ? 'table-save saved' : 'table-save'} aria-label={saved ? 'Remove saved flight' : 'Save flight'} onClick={() => dispatch(savedFlightActions.toggleSavedFlight(flightId))}><Bookmark size={16} fill={saved ? 'currentColor' : 'none'} /></button>
}

export function FlightsPage({ direction }: { direction: FlightDirection }) {
  return (
    <main className="page-shell airport-page">
      <PageHeading eyebrow={direction === 'departure' ? 'FLIGHT INFORMATION / DEPARTURES' : 'FLIGHT INFORMATION / ARRIVALS'} title={direction === 'departure' ? 'Departures' : 'Arrivals'} description={direction === 'departure' ? 'Find a sample departure, check its terminal details, and save a flight to your demo trip list.' : 'Find a sample arrival and review its estimated time and baggage information.'} />
      <div className="flight-page-tabs"><Link className={direction === 'departure' ? 'active' : ''} to="/flights/departures"><ArrowUp size={15} /> Departures</Link><Link className={direction === 'arrival' ? 'active' : ''} to="/flights/arrivals"><ArrowDown size={15} /> Arrivals</Link><Link to="/flight-board"><BellRing size={15} /> Airport board</Link></div>
      <FlightFilters direction={direction} />
    </main>
  )
}

export function FlightBoardPage() {
  const dispatch = useAppDispatch()
  const flights = useAppSelector((state) => state.flights.items)
  const demoMode = useAppSelector((state) => state.flights.demoMode)
  const [direction, setDirection] = useState<'all' | FlightDirection>('all')
  const rows = flights.filter((flight) => direction === 'all' || flight.direction === direction).slice(0, 18)
  useEffect(() => {
    if (!demoMode) return
    const interval = window.setInterval(() => dispatch(flightActions.cycleDemoStatuses()), 12000)
    return () => window.clearInterval(interval)
  }, [demoMode, dispatch])
  return (
    <main className="flight-board-page">
      <div className="board-heading"><div><span className="eyebrow-label">AEROVIA AIRPORT / DEMONSTRATION MODE</span><h1>Flight information</h1><p>Schedules on this board are fictional sample data and are not live flight information.</p></div><div className="board-live"><i /> SAMPLE BOARD</div></div>
      <div className="board-controls"><div className="board-tabs"><button className={direction === 'all' ? 'active' : ''} onClick={() => setDirection('all')}>All flights</button><button className={direction === 'departure' ? 'active' : ''} onClick={() => setDirection('departure')}>Departures</button><button className={direction === 'arrival' ? 'active' : ''} onClick={() => setDirection('arrival')}>Arrivals</button></div><button className={demoMode ? 'demo-toggle active' : 'demo-toggle'} onClick={() => dispatch(flightActions.setDemoMode(!demoMode))}><RefreshCw size={15} className={demoMode ? 'spin-icon' : ''} /> {demoMode ? 'Demo updates on' : 'Start demo updates'}</button></div>
      <div className="digital-board">
        <div className="digital-board-label"><span>FLIGHT</span><span>DESTINATION / ORIGIN</span><span>SCHEDULED</span><span>ESTIMATED</span><span>GATE</span><span>STATUS</span></div>
        <AnimateBoard rows={rows} />
      </div>
      <div className="board-footer"><span><i className={demoMode ? 'status-dot pulsing' : 'status-dot'} /> {demoMode ? 'Local demonstration status cycle is running' : 'Demonstration mode is paused'}</span><Link to="/flights/departures">Search all sample flights <ArrowRight size={15} /></Link></div>
      <div className="demo-notice"><ShieldCheck size={15} /> {demoNotice}</div>
    </main>
  )
}

function AnimateBoard({ rows }: { rows: Flight[] }) {
  return <div className="digital-board-rows"><motion.div layout className="digital-board-list">
    {rows.map((flight) => <motion.div key={flight.id} layout className="digital-board-row" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .22 }}>
      <Link to={`/flights/${flight.id}`} className="board-flight-number"><span>{flight.airlineCode}</span>{flight.number.slice(2)}</Link>
      <Link to={`/flights/${flight.id}`} className="board-destination"><strong>{flight.direction === 'departure' ? flight.destination : flight.origin}</strong><small>{flight.airlineName} · {flight.direction}</small></Link>
      <span>{flight.scheduledTime}</span><strong className={flight.status === 'Delayed' ? 'time-delayed' : ''}>{flight.estimatedTime}</strong><span className="board-gate">{flight.terminal} · {flight.gate}</span><StatusBadge status={flight.status} />
    </motion.div>)}
  </motion.div></div>
}

export function FlightDetailsPage() {
  const { flightId } = useParams()
  const flight = useAppSelector((state) => state.flights.items.find((item) => item.id === flightId))
  const dispatch = useAppDispatch()
  const saved = useAppSelector((state) => flight ? state.savedFlights.flightIds.includes(flight.id) : false)
  if (!flight) return <main className="page-shell"><div className="empty-panel"><h2>Flight not found</h2><p>This sample flight may have been removed from the local admin demo.</p><Link className="primary-button" to="/flights/departures">Back to flights</Link></div></main>
  const isDeparture = flight.direction === 'departure'
  const checkpoints = isDeparture ? ['Check-in', 'Security', 'Boarding', 'Departed'] : ['Landed', 'Immigration', 'Baggage claim', 'Arrivals hall']
  const currentStep = flight.status === 'Delayed' || flight.status === 'Cancelled' ? 1 : flight.status === 'Boarding' ? 2 : flight.status === 'Departed' || flight.status === 'Landed' ? 3 : flight.status === 'Check-in Open' ? 1 : 0
  const toggleSaved = () => {
    dispatch(savedFlightActions.toggleSavedFlight(flight.id))
    toast.success(saved ? 'Flight removed from saved trips' : 'Flight saved to My trips')
  }
  return (
    <main className="page-shell flight-detail-page">
      <Link to={`/flights/${isDeparture ? 'departures' : 'arrivals'}`} className="back-link"><ArrowLeft size={15} /> Back to {isDeparture ? 'departures' : 'arrivals'}</Link>
      <div className="flight-detail-heading"><div><span className="eyebrow-label">{flight.airlineName} · {flight.number}</span><h1>{isDeparture ? 'Departing to' : 'Arriving from'} {isDeparture ? flight.destination : flight.origin}</h1><p>{isDeparture ? `${airportCity} (${airportCode}) to ${flight.destination}` : `${flight.origin} to ${airportCity} (${airportCode})`}</p></div><StatusBadge status={flight.status} /></div>
      <div className="flight-detail-grid">
        <section className="flight-detail-card">
          <div className="flight-route-summary"><div><small>{isDeparture ? 'DEPARTURE' : 'ORIGIN'}</small><strong>{isDeparture ? airportCode : flight.origin.slice(0, 3).toUpperCase()}</strong><span>{isDeparture ? airportCity : flight.origin}</span></div><div className="route-line"><Plane size={18} /><i /></div><div><small>{isDeparture ? 'DESTINATION' : 'ARRIVAL'}</small><strong>{isDeparture ? flight.destination.slice(0, 3).toUpperCase() : airportCode}</strong><span>{isDeparture ? flight.destination : airportCity}</span></div></div>
          <div className="flight-detail-info-grid"><div><small>Scheduled</small><strong>{flight.scheduledTime}</strong></div><div><small>Estimated</small><strong>{flight.estimatedTime}</strong></div><div><small>Terminal</small><strong>{flight.terminal}</strong></div><div><small>{isDeparture ? 'Gate' : 'Baggage belt'}</small><strong>{isDeparture ? flight.gate : flight.baggage}</strong></div><div><small>{isDeparture ? 'Check-in area' : 'Airline'}</small><strong>{isDeparture ? flight.checkIn : flight.airlineName}</strong></div><div><small>Travel date</small><strong>{flight.date}</strong></div></div>
          <button className={saved ? 'secondary-button saved-action' : 'secondary-button saved-action'} onClick={toggleSaved}><Bookmark size={16} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved to My trips' : 'Save this flight'}</button>
        </section>
        <section className="flight-timeline-card"><span className="eyebrow-label">YOUR AIRPORT JOURNEY</span><h2>{isDeparture ? 'From check-in to takeoff' : 'From touchdown to onward travel'}</h2><div className="flight-timeline">{checkpoints.map((step, index) => <div key={step} className={index <= currentStep ? 'timeline-step complete' : 'timeline-step'}><span>{index < currentStep ? '✓' : `0${index + 1}`}</span><div><strong>{step}</strong><small>{index === currentStep ? 'Current sample status' : index < currentStep ? 'Sample step complete' : 'Next sample step'}</small></div></div>)}</div><p>This journey guide is illustrative. Follow airport signage and your airline's latest instructions.</p></section>
      </div>
      <div className="flight-detail-help"><Clock3 size={16} /> Times and operational details on this page are sample demonstration data only.</div>
    </main>
  )
}
