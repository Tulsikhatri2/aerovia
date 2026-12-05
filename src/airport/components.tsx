import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Bookmark, CalendarDays, MapPin, Plane, Search } from 'lucide-react'
import { useAppDispatch, useAppSelector, savedFlightActions } from '../store'
import { airportCity, airportCode, destinations } from './data'
import type { Flight, FlightStatus } from './types'

export function PageHeading({ eyebrow, title, description, level = 1 }: { eyebrow: string; title: string; description?: string; level?: 1 | 2 }) {
  const Heading = level === 1 ? 'h1' : 'h2'
  return (
    <div className="page-heading">
      <span className="eyebrow-label">{eyebrow}</span>
      <Heading>{title}</Heading>
      {description && <p>{description}</p>}
    </div>
  )
}

export function StatusBadge({ status }: { status: FlightStatus }) {
  return <span className={`status-badge status-${status.toLowerCase().replaceAll(' ', '-')}`}><i />{status}</span>
}

export function FlightSearch({ compact = false }: { compact?: boolean }) {
  const navigate = useNavigate()
  const [direction, setDirection] = useState<'departures' | 'arrivals'>('departures')
  const [query, setQuery] = useState('')
  const [date, setDate] = useState('')
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    if (date) params.set('date', date)
    const search = params.toString()
    navigate(`/flights/${direction}${search ? `?${search}` : ''}`)
  }
  return (
    <form className={compact ? 'flight-search flight-search-compact' : 'flight-search'} onSubmit={submit}>
      <div className="search-tabs" role="tablist" aria-label="Flight type">
        <button type="button" role="tab" className={direction === 'departures' ? 'active' : ''} aria-selected={direction === 'departures'} onClick={() => setDirection('departures')}>Departures</button>
        <button type="button" role="tab" className={direction === 'arrivals' ? 'active' : ''} aria-selected={direction === 'arrivals'} onClick={() => setDirection('arrivals')}>Arrivals</button>
      </div>
      <div className="search-fields">
        <label className="flight-search-query"><span>Flight, city or airline</span><div><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="e.g. AU214 or Tokyo" aria-label="Search by flight, city, or airline" /></div></label>
        <label className="flight-search-date"><span>Travel date</span><div><CalendarDays size={17} /><input type="date" value={date} onChange={(event) => setDate(event.target.value)} aria-label="Travel date" /></div></label>
        <button className="primary-button" type="submit">Find a flight <ArrowRight size={17} /></button>
      </div>
      <small className="demo-caption">Sample flight data · Not live airport information</small>
    </form>
  )
}

export function FlightCard({ flight, showDate = false }: { flight: Flight; showDate?: boolean }) {
  const dispatch = useAppDispatch()
  const savedIds = useAppSelector((state) => state.savedFlights.flightIds)
  const saved = savedIds.includes(flight.id)
  const city = flight.direction === 'departure' ? flight.destination : flight.origin
  const cityCode = destinations.find((destination) => destination.city === city)?.code || airportCode
  return (
    <article className="flight-card">
      <Link to={`/flights/${flight.id}`} className="flight-card-main">
        <div className="flight-card-airline"><span className="airline-mark">{flight.airlineCode.slice(0, 1)}</span><span><strong>{flight.airlineName}</strong><small>{flight.number}</small></span></div>
        <div className="flight-card-route"><strong>{city}</strong><small>{cityCode} · {flight.direction === 'departure' ? 'Destination' : 'Origin'}</small></div>
        <div className="flight-card-time"><strong>{flight.scheduledTime}</strong><small>{showDate ? flight.date : `Est. ${flight.estimatedTime}`}</small></div>
        <div className="flight-card-gate"><strong>{flight.terminal} · {flight.gate}</strong><small>{flight.direction === 'departure' ? `Check-in ${flight.checkIn}` : `Belt ${flight.baggage}`}</small></div>
        <StatusBadge status={flight.status} />
      </Link>
      <button className={saved ? 'flight-save saved' : 'flight-save'} aria-label={saved ? 'Remove saved flight' : 'Save flight'} onClick={() => dispatch(savedFlightActions.toggleSavedFlight(flight.id))}><Bookmark size={16} fill={saved ? 'currentColor' : 'none'} /></button>
    </article>
  )
}

export function FilteredFlightList({ direction, limit }: { direction: 'departure' | 'arrival'; limit?: number }) {
  const flights = useAppSelector((state) => state.flights.items)
  const rows = useMemo(() => flights.filter((flight) => flight.direction === direction).slice(0, limit), [flights, direction, limit])
  return <div className="flight-list">{rows.map((flight) => <FlightCard key={flight.id} flight={flight} />)}</div>
}

export function AirportAddress() {
  return <span className="airport-address"><MapPin size={14} /> {airportCity} · {airportCode}</span>
}

export function AirportImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className={`image-fallback ${className}`} role="img" aria-label={alt}><Plane size={24} /><span>Aerovia Airport</span></div>
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
}
