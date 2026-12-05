import { useState } from 'react'
import { ArrowRight, CarFront, Clock3, Coffee, Luggage, MapPin, Search, TrainFront, UtensilsCrossed, Wifi } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AirportImage, PageHeading } from '../components'
import { airportCity, demoNotice, listings } from '../data'
import { parkingActions, useAppDispatch, useAppSelector } from '../../store'

export function ServicesPage() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const services = useAppSelector((state) => state.services.items)
  const categories = ['All', ...new Set(services.map((service) => service.category))]
  const filtered = services.filter((service) => (category === 'All' || service.category === category) && `${service.name} ${service.location} ${service.description}`.toLowerCase().includes(query.toLowerCase().trim()))
  const icons = [MapPin, Luggage, Wifi, Coffee, CarFront, Clock3]
  return (
    <main className="page-shell airport-page">
      <PageHeading eyebrow="PASSENGER SERVICES" title="A little help goes a long way." description="Find sample information for a more comfortable and confident airport visit." />
      <div className="directory-controls"><label className="directory-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search airport services" aria-label="Search services" /></label><div className="filter-pills">{categories.map((item) => <button key={item} className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
      <div className="service-grid">{filtered.map((service, index) => {
        const Icon = icons[index % icons.length]
        return <article className="service-card" key={service.id}><span className="service-icon"><Icon size={20} /></span><small>{service.category}</small><h2>{service.name}</h2><p>{service.description}</p><div className="service-location"><MapPin size={14} /> {service.terminal} · {service.location}</div><div className="service-hours"><Clock3 size={14} /> {service.hours}</div></article>
      })}</div>
      <div className="assistance-note"><strong>Need assistance?</strong><span>For airline-specific requests, contact the airline directly before travel.</span><Link to="/contact">Contact us <ArrowRight size={14} /></Link></div>
      <p className="demo-notice">{demoNotice}</p>
    </main>
  )
}

export function ShopsDiningPage() {
  const [kind, setKind] = useState<'All' | 'Dining' | 'Shopping'>('All')
  const [category, setCategory] = useState('All')
  const [terminal, setTerminal] = useState('All')
  const [query, setQuery] = useState('')
  const categories = ['All', ...new Set(listings.filter((item) => kind === 'All' || item.kind === kind).map((item) => item.category))]
  const filtered = listings.filter((item) => (kind === 'All' || item.kind === kind)
    && (category === 'All' || item.category === category)
    && (terminal === 'All' || item.terminal === terminal)
    && `${item.name} ${item.category} ${item.location}`.toLowerCase().includes(query.toLowerCase().trim()))
  return (
    <main className="page-shell airport-page">
      <PageHeading eyebrow="BEFORE YOU BOARD" title="Good things, close by." description="Explore sample dining and shopping options across the Aerovia terminals." />
      <div className="listing-kind-tabs"><button className={kind === 'All' ? 'active' : ''} onClick={() => { setKind('All'); setCategory('All') }}>Everything</button><button className={kind === 'Dining' ? 'active' : ''} onClick={() => { setKind('Dining'); setCategory('All') }}><UtensilsCrossed size={15} /> Dining</button><button className={kind === 'Shopping' ? 'active' : ''} onClick={() => { setKind('Shopping'); setCategory('All') }}>Shopping</button></div>
      <div className="listing-controls"><label className="directory-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search places" aria-label="Search shops and dining" /></label><select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">{categories.map((item) => <option key={item}>{item}</option>)}</select><select value={terminal} onChange={(event) => setTerminal(event.target.value)} aria-label="Filter by terminal"><option>All</option><option>T1</option><option>T2</option><option>T3</option></select></div>
      <p className="result-count">{filtered.length} sample places</p>
      <div className="listing-grid">{filtered.map((item) => <article className="listing-card" key={item.id}><div className="listing-image"><AirportImage src={item.image} alt={item.name} /><span>{item.kind}</span></div><div className="listing-card-content"><small>{item.category} · {item.price}</small><h2>{item.name}</h2><p>{item.description}</p><div><MapPin size={14} /> {item.terminal} · {item.location}</div><div><Clock3 size={14} /> {item.hours}</div></div></article>)}</div>
      {filtered.length === 0 && <div className="empty-panel"><h3>No places found</h3><p>Change your search or filters to see more results.</p></div>}
      <p className="demo-notice">These business names, menus, and operating hours are sample content, not actual airport tenants.</p>
    </main>
  )
}

function localDateTime(date: Date) {
  const offset = date.getTimezoneOffset() * 60000
  return new Date(date.getTime() - offset).toISOString().slice(0, 16)
}

export function ParkingPage() {
  const dispatch = useAppDispatch()
  const options = useAppSelector((state) => state.parking.items)
  const selectedOptionId = useAppSelector((state) => state.parking.selectedOptionId)
  const selected = options.find((option) => option.id === selectedOptionId) || options[0]
  const [entry, setEntry] = useState(() => localDateTime(new Date(Date.now() + 60 * 60 * 1000)))
  const [exit, setExit] = useState(() => localDateTime(new Date(Date.now() + 26 * 60 * 60 * 1000)))
  const [calculated, setCalculated] = useState(false)
  const durationMs = new Date(exit).getTime() - new Date(entry).getTime()
  const validDuration = Number.isFinite(durationMs) && durationMs > 0
  const hours = validDuration ? Math.ceil(durationMs / 3_600_000) : 0
  const total = validDuration ? (selected.unit === 'hour' ? hours * selected.rate : Math.ceil(hours / 24) * selected.rate) : 0
  return (
    <main className="page-shell airport-page">
      <PageHeading eyebrow="PARKING AT AEROVIA" title="A smoother start, from the curb." description="Compare sample parking options and estimate a fee using the local demonstration calculator." />
      <div className="parking-grid">{options.map((option) => <button key={option.id} className={selected.id === option.id ? 'parking-option active' : 'parking-option'} onClick={() => dispatch(parkingActions.setParkingOption(option.id))}><span className="parking-option-icon"><CarFront size={21} /></span><small>{option.id === 'premium' ? 'CLOSE TO TERMINAL' : option.id === 'long' ? 'EXTENDED STAYS' : 'PARKING OPTION'}</small><strong>{option.name}</strong><span className="parking-rate">${option.rate}<small>/{option.unit}</small></span><p>{option.description}</p><span className="parking-option-meta">{option.distance} · {option.capacity.split('·')[0]}</span></button>)}</div>
      <section className="parking-calculator"><div className="calculator-copy"><span className="eyebrow-label">ESTIMATE YOUR PARKING</span><h2>A quick cost preview.</h2><p>Choose your sample arrival and exit times. No reservation or payment is made.</p><div className="calculator-footnote">Pricing, distance, and capacity are illustrative and may not reflect real operations.</div></div><div className="calculator-form"><label>Entry date & time<input type="datetime-local" value={entry} onChange={(event) => { setEntry(event.target.value); setCalculated(false) }} /></label><label>Exit date & time<input type="datetime-local" value={exit} onChange={(event) => { setExit(event.target.value); setCalculated(false) }} /></label><button className="primary-button" onClick={() => setCalculated(true)}>Calculate estimate <ArrowRight size={15} /></button>{calculated && <div className={validDuration ? 'calculator-result' : 'calculator-result error'}>{validDuration ? <><small>ILLUSTRATIVE ESTIMATE · {selected.name}</small><strong>${total.toFixed(2)}</strong><span>{hours} hours · {selected.unit === 'hour' ? `$${selected.rate} × ${hours} hours` : `$${selected.rate} × ${Math.ceil(hours / 24)} days`}</span></> : <span>Choose an exit time after your entry time to calculate a sample estimate.</span>}</div>}</div></section>
      <section className="parking-pickup"><span className="eyebrow-label">PICK-UP & DROP-OFF</span><h2>Quick stops, clearly signed.</h2><p>Use designated curbside zones and follow airport signage. Accessible drop-off areas are available near each terminal entrance.</p><Link className="text-arrow" to="/transport">Explore ground transportation <ArrowRight size={15} /></Link></section>
      <p className="demo-notice">{demoNotice} No parking reservations or payments are processed.</p>
    </main>
  )
}

export function TransportPage() {
  const [mode, setMode] = useState('All')
  const [query, setQuery] = useState('')
  const options = useAppSelector((state) => state.transport.items)
  const modes = ['All', ...new Set(options.map((option) => option.mode))]
  const filtered = options.filter((option) => (mode === 'All' || option.mode === mode) && `${option.name} ${option.destination} ${option.pickup}`.toLowerCase().includes(query.toLowerCase().trim()))
  const TransportIcon = ({ transportMode }: { transportMode: string }) => transportMode === 'Train' || transportMode === 'Metro' ? <TrainFront size={21} /> : transportMode === 'Bus' ? <CarFront size={21} /> : <MapPin size={21} />
  return (
    <main className="page-shell airport-page">
      <PageHeading eyebrow="GROUND TRANSPORT" title="The next part of your journey." description="Compare sample transport options from Aerovia International Airport to the city and beyond." />
      <div className="transport-route-banner"><span className="route-point">{airportCity} Airport <strong>AUR</strong></span><i /><span className="route-point">City connections <strong>7 options</strong></span><small>Illustrative routes and times</small></div>
      <div className="directory-controls"><label className="directory-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search transport or destination" aria-label="Search ground transport" /></label><div className="filter-pills">{modes.map((item) => <button key={item} className={mode === item ? 'active' : ''} onClick={() => setMode(item)}>{item}</button>)}</div></div>
      <div className="transport-grid">{filtered.map((option) => <article className="transport-card" key={option.id}><span className="transport-icon"><TransportIcon transportMode={option.mode} /></span><small>{option.mode} · {option.terminal}</small><h2>{option.name}</h2><p>{option.description}</p><div className="transport-facts"><span><MapPin size={14} />{option.pickup}</span><span><Clock3 size={14} />{option.time}</span></div><div className="transport-card-bottom"><span>To {option.destination}</span><strong>{option.price}</strong></div></article>)}</div>
      <div className="map-disclaimer"><MapPin size={14} /> Pickup zones, estimated journey times, and prices are sample information, not live transport guidance.</div>
    </main>
  )
}

const travelGuides = {
  'Before you fly': [
    ['Check-in with your airline', 'Use your airline’s current check-in guidance and confirm your terminal before leaving home.'],
    ['Prepare travel documents', 'Keep required travel documents accessible. Check relevant official government sources for entry requirements.'],
    ['Plan for your airport arrival', 'Allow time for check-in, baggage drop, security, and a walk to your gate. Your airline can advise on its recommended timings.'],
    ['Review baggage details', 'Baggage allowance and restricted-item rules vary by airline and route. Confirm them with your airline and official authorities.'],
  ],
  'At the airport': [
    ['Find your check-in area', 'Check the sample terminal guide, then confirm current counter and flight information with your airline.'],
    ['Follow security signs', 'Keep documents and items ready and follow instructions from airport and security staff.'],
    ['Make your way to the gate', 'Gate information may change. Check official flight updates and allow time to walk to your departure area.'],
    ['Ask for assistance', 'Speak with an information desk or your airline if you need help navigating the terminal.'],
  ],
  'After arrival': [
    ['Follow arrival signs', 'Follow airport directions for immigration, baggage reclaim, customs, and the arrivals hall.'],
    ['Check the baggage screens', 'Confirm the baggage belt for your flight using the airport’s current arrival displays.'],
    ['Choose your onward journey', 'Use signed transport pickup areas and verify schedules and pricing with the transport operator.'],
    ['Need a hand?', 'Information desks can help with general airport questions and locating passenger services.'],
  ],
}

type TravelTab = keyof typeof travelGuides

export function TravelInformationPage() {
  const [activeTab, setActiveTab] = useState<TravelTab>('Before you fly')
  return (
    <main className="page-shell airport-page">
      <PageHeading eyebrow="TRAVEL INFORMATION" title="Ready for what comes next." description="Helpful general reminders for before, during, and after a journey. This page is informational, not legal or immigration advice." />
      <div className="travel-tabs" role="tablist" aria-label="Travel stages">{Object.keys(travelGuides).map((tab) => <button key={tab} role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? 'active' : ''} onClick={() => setActiveTab(tab as TravelTab)}>{tab}</button>)}</div>
      <div className="travel-guide-layout"><div className="travel-guide-list">{travelGuides[activeTab].map(([title, description], index) => <article key={title}><span>0{index + 1}</span><div><h2>{title}</h2><p>{description}</p></div></article>)}</div><aside className="travel-side-card"><span className="eyebrow-label">A SIMPLE CHECKLIST</span><h2>Small details. Smoother days.</h2><p>Airline policies and official travel requirements can change. Confirm important details with your carrier and relevant authorities before you travel.</p><Link className="primary-button" to="/baggage">Baggage & security guide <ArrowRight size={15} /></Link></aside></div>
      <div className="info-link-grid"><Link to="/services">Passenger services <ArrowRight size={15} /></Link><Link to="/terminal">Terminal guide <ArrowRight size={15} /></Link><Link to="/transport">Ground transport <ArrowRight size={15} /></Link><Link to="/contact">Contact the airport <ArrowRight size={15} /></Link></div>
    </main>
  )
}

export function BaggageGuidePage() {
  const [active, setActive] = useState('Cabin baggage')
  const guides = {
    'Cabin baggage': 'Cabin bag size, weight limits, and permitted items are set by your airline and may depend on your fare or route. Check directly with the carrier before packing.',
    'Checked baggage': 'Check your ticket for the number and weight of checked bags included. Keep valuables, medications, and essential documents with you where permitted.',
    'Restricted items': 'Safety restrictions vary by location and item. Review current official airport security and government authority guidance rather than relying on an example list.',
    'Lost baggage': 'If a checked bag is delayed or missing, contact the airline baggage service desk before leaving the arrivals area and keep your baggage receipt.',
    'Lost property': 'For items left in public airport areas, visit the sample Lost Property desk shown in our services directory. Airline cabin items should be reported to the carrier.',
  }
  return (
    <main className="page-shell airport-page">
      <PageHeading eyebrow="BAGGAGE & SECURITY" title="Travel a little lighter." description="General passenger guidance. Policies and security requirements vary; confirm current rules with your airline and official authorities." />
      <div className="baggage-guide-layout"><nav className="baggage-tabs" aria-label="Baggage topics">{Object.keys(guides).map((topic) => <button key={topic} className={active === topic ? 'active' : ''} onClick={() => setActive(topic)}>{topic}<ArrowRight size={14} /></button>)}</nav><article className="baggage-guide-content"><span className="eyebrow-label">PASSENGER GUIDE</span><h2>{active}</h2><p>{guides[active as keyof typeof guides]}</p><div className="baggage-caution">This sample guide is not an official security, customs, or airline policy. Refer to the relevant official source for current requirements.</div><Link className="text-arrow" to="/travel-info">See all travel information <ArrowRight size={15} /></Link></article></div>
    </main>
  )
}

export function AnnouncementsPage() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const items = useAppSelector((state) => state.announcements.items)
  const categories = ['All', ...new Set(items.map((item) => item.category))]
  const filtered = items.filter((item) => (category === 'All' || item.category === category) && `${item.title} ${item.description}`.toLowerCase().includes(query.toLowerCase().trim()))
  return (
    <main className="page-shell airport-page">
      <PageHeading eyebrow="AEROVIA AIRPORT / UPDATES" title="Notices for your next visit." description="Local demonstration announcements. They do not describe current airport operating conditions." />
      <div className="directory-controls"><label className="directory-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search airport updates" aria-label="Search announcements" /></label><div className="filter-pills">{categories.map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
      <div className="announcement-list">{filtered.map((item, index) => <article className="announcement-list-card" key={item.id}><span className={`priority-mark priority-${item.priority.toLowerCase().replaceAll(' ', '-')}`}>{item.priority}</span><span className="announcement-date">{item.category} · {item.date}</span><h2>{item.title}</h2><p>{item.description}</p><span className="announcement-index">0{index + 1}</span></article>)}</div>
      {filtered.length === 0 && <div className="empty-panel"><h3>No notices match</h3><p>Try clearing the selected category or changing your search.</p></div>}
      <p className="demo-notice">{demoNotice}</p>
    </main>
  )
}

export function AboutPage() {
  return <main className="page-shell airport-page"><PageHeading eyebrow="ABOUT AEROVIA" title="Designed around the journey." description="Aerovia International Airport is a fictional airport brand created for this frontend demonstration." /><div className="about-hero"><div className="about-orb"><span>A</span><i /><i /><i /></div><div><span className="eyebrow-label">A BETTER BEGINNING TO EVERYWHERE</span><h2>Thoughtful travel starts with thoughtful details.</h2><p>From clear information and welcoming spaces to helpful connections across the city, Aerovia represents a premium airport experience concept. All schedules, airlines, facilities, and prices on this site are mock data.</p><Link className="primary-button" to="/terminal">Explore the terminal <ArrowRight size={15} /></Link></div></div><div className="about-stats"><div><strong>3</strong><span>Illustrative terminals</span></div><div><strong>12</strong><span>Sample airlines</span></div><div><strong>60</strong><span>Mock flight schedules</span></div><div><strong>0</strong><span>Live integrations</span></div></div></main>
}
