import { lazy, Suspense, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { ArrowRight, Bell, Bookmark, Check, CircleUserRound, LogOut, Mail, MapPin, MessageSquareText, Plane, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FlightCard, PageHeading } from '../components'
import { airportCode, airportCity, airlines, destinations, demoNotice, flightStatuses } from '../data'
import type { Flight, FlightStatus } from '../types'
import {
  adminActions, announcementActions, flightActions, savedFlightActions, userActions,
  useAppDispatch, useAppSelector,
} from '../../store'

const AdminCharts = lazy(() => import('./AdminCharts'))

const profileSchema = z.object({
  name: z.string().trim().min(2, 'Enter at least 2 characters.'),
  email: z.email('Enter a valid email address.'),
  homeCity: z.string().trim().max(80, 'Keep your home city under 80 characters.'),
})

type ProfileForm = z.infer<typeof profileSchema>

export function AccountPage() {
  const dispatch = useAppDispatch()
  const profile = useAppSelector((state) => state.user.profile)
  const {
    register, handleSubmit, formState: { errors, isSubmitting }, reset,
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: profile
      ? { name: profile.name, email: profile.email, homeCity: profile.homeCity }
      : { name: '', email: '', homeCity: '' },
  })
  const onSubmit = (values: ProfileForm) => {
    dispatch(userActions.signInDemo({
      id: profile?.id || 'demo-profile',
      name: values.name,
      email: values.email,
      homeCity: values.homeCity,
      notifications: profile?.notifications ?? true,
    }))
    toast.success('Demo profile saved on this device. No account was created.')
  }
  const signOut = () => {
    dispatch(userActions.signOutDemo())
    reset({ name: '', email: '', homeCity: '' })
    toast.info('Demo profile cleared from this device.')
  }
  return (
    <main className="page-shell airport-page account-page">
      <PageHeading eyebrow="YOUR AEROVIA" title={profile ? `Welcome, ${profile.name.split(' ')[0]}.` : 'Your journey, in one place.'} description="Save sample flights and destinations in this browser. This demo does not create an online account or book travel." />
      {profile ? <div className="account-layout">
        <section className="account-card account-profile-card"><div className="account-avatar"><CircleUserRound size={25} /></div><span className="eyebrow-label">LOCAL DEMO PROFILE</span><h2>{profile.name}</h2><p>{profile.email}</p>{profile.homeCity && <p>Home city · {profile.homeCity}</p>}<label className="notification-preference"><input type="checkbox" checked={profile.notifications} onChange={(event) => dispatch(userActions.updateProfile({ notifications: event.target.checked }))} /><span><Bell size={16} /> Demo travel notice preference</span></label><small>This preference is stored only in this browser and does not send notifications.</small><button className="secondary-button" onClick={signOut}><LogOut size={15} /> Clear demo profile</button></section>
        <SavedTripsPanel />
      </div> : <div className="account-layout"><section className="account-welcome-card"><div className="account-avatar"><Plane size={23} /></div><span className="eyebrow-label">A LOCAL DEMO PROFILE</span><h2>Make your trip list yours.</h2><p>Enter a display name and email to preview a saved profile experience. This information stays in this browser only.</p><div className="account-promise"><Check size={16} /> No password, online account, or booking required.</div></section><form className="account-form" onSubmit={handleSubmit(onSubmit)} noValidate><span className="eyebrow-label">CONTINUE IN DEMO MODE</span><label>Your name<input autoComplete="name" {...register('name')} placeholder="Alex Morgan" />{errors.name && <small className="field-error">{errors.name.message}</small>}</label><label>Email address<input type="email" autoComplete="email" {...register('email')} placeholder="you@example.com" />{errors.email && <small className="field-error">{errors.email.message}</small>}</label><label>Home city <span>(optional)</span><input {...register('homeCity')} placeholder="Aurelia Bay" />{errors.homeCity && <small className="field-error">{errors.homeCity.message}</small>}</label><button className="primary-button" disabled={isSubmitting}>Create local demo profile <ArrowRight size={15} /></button><small>Your profile is not sent to a server. {demoNotice}</small></form></div>}
      {!profile && <p className="demo-notice">Your saved trips are still available in this browser; you can view them below without creating a profile.</p>}
      {!profile && <SavedTripsPanel />}
    </main>
  )
}

function SavedTripsPanel() {
  const flightIds = useAppSelector((state) => state.savedFlights.flightIds)
  const destinationIds = useAppSelector((state) => state.savedFlights.destinationIds)
  const dispatch = useAppDispatch()
  const allFlights = useAppSelector((state) => state.flights.items)
  const flights = allFlights.filter((flight) => flightIds.includes(flight.id))
  const savedDestinations = destinations.filter((destination) => destinationIds.includes(destination.id))
  return (
    <section className="saved-trips-panel"><div className="saved-trips-heading"><div><span className="eyebrow-label">SAVED ON THIS DEVICE</span><h2>My trips</h2></div><Bookmark size={20} /></div>
      <div className="saved-trip-section"><h3>Flights <span>{flights.length}</span></h3>{flights.length ? flights.map((flight) => <div className="saved-flight-row" key={flight.id}><FlightCard flight={flight} /><button className="remove-saved" aria-label={`Remove ${flight.number} from saved trips`} onClick={() => dispatch(savedFlightActions.toggleSavedFlight(flight.id))}><Trash2 size={15} /></button></div>) : <p>No saved flights yet. Browse sample <Link to="/flights/departures">departures</Link> to add one.</p>}</div>
      <div className="saved-trip-section"><h3>Destinations <span>{savedDestinations.length}</span></h3>{savedDestinations.length ? <div className="saved-destination-list">{savedDestinations.map((destination) => <div key={destination.id}><Link to={`/destinations/${destination.id}`}><strong>{destination.city}</strong><small>{destination.country} · {destination.code}</small></Link><button className="remove-saved" aria-label={`Remove ${destination.city} from saved destinations`} onClick={() => dispatch(savedFlightActions.toggleSavedDestination(destination.id))}><Trash2 size={15} /></button></div>)}</div> : <p>No saved destinations yet. <Link to="/destinations">Explore destinations</Link> to save one.</p>}</div>
    </section>
  )
}

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.email('Enter a valid email address.'),
  topic: z.string().min(1, 'Choose a topic.'),
  message: z.string().trim().min(10, 'Please include at least 10 characters.').max(1500, 'Keep your message under 1,500 characters.'),
})
type ContactForm = z.infer<typeof contactSchema>

export function ContactPage() {
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', topic: '', message: '' },
  })
  const submit = (values: ContactForm) => {
    setSent(true)
    toast.info(`Demo form validated for ${values.topic.toLowerCase()}. No message was sent.`)
    reset()
  }
  return (
    <main className="page-shell airport-page contact-page">
      <PageHeading eyebrow="CONTACT AEROVIA" title="We’re listening." description="Questions, feedback, or a little help finding your way? Send a message through this local form demo." />
      <div className="contact-layout"><aside className="contact-side-card"><div className="contact-icon"><MessageSquareText size={22} /></div><span className="eyebrow-label">PASSENGER SUPPORT</span><h2>Here when you need us.</h2><p>For questions about tickets, check-in, baggage allowances, or special assistance, your airline is the best first contact.</p><div className="contact-method"><Mail size={17} /><div><small>GENERAL DEMO CONTACT</small><strong>hello@aerovia-airport.example</strong></div></div><div className="contact-method"><MapPinIcon /><div><small>FICTIONAL LOCATION</small><strong>{airportCity} · {airportCode}</strong></div></div><p className="demo-notice">{demoNotice} No data is sent or stored when you submit this form.</p></aside>
        <form className="contact-form" onSubmit={handleSubmit(submit)} noValidate><span className="eyebrow-label">SEND A NOTE</span><div className="form-two-col"><label>Your name<input autoComplete="name" {...register('name')} placeholder="Your name" />{errors.name && <small className="field-error">{errors.name.message}</small>}</label><label>Email address<input type="email" autoComplete="email" {...register('email')} placeholder="you@example.com" />{errors.email && <small className="field-error">{errors.email.message}</small>}</label></div><label>What can we help with?<select {...register('topic')}><option value="">Select a topic</option><option>Airport services</option><option>Accessibility</option><option>Lost property</option><option>Feedback</option><option>Other</option></select>{errors.topic && <small className="field-error">{errors.topic.message}</small>}</label><label>Your message<textarea rows={6} maxLength={1500} {...register('message')} placeholder="Tell us a little more..." />{errors.message && <small className="field-error">{errors.message.message}</small>}</label><button className="primary-button" disabled={isSubmitting}>Validate demo message <ArrowRight size={15} /></button>{sent && <p className="form-feedback" role="status"><Check size={16} /> Your form passed demo validation. Nothing was transmitted or saved.</p>}</form></div>
    </main>
  )
}

function MapPinIcon() {
  return <MapPin size={17} aria-hidden="true" />
}

type AdminTab = 'Overview' | 'Flights' | 'Announcements'
const adminFlightSchema = z.object({
  number: z.string().trim().regex(/^[A-Za-z]{2,3}\s?\d{1,4}$/, 'Use a flight number such as AU205.').max(8),
  destination: z.string().trim().min(2, 'Enter a destination.'),
  direction: z.enum(['departure', 'arrival']),
  terminal: z.enum(['T1', 'T2', 'T3']),
  scheduledTime: z.string().min(1, 'Select a time.'),
})
type AdminFlightForm = z.infer<typeof adminFlightSchema>

export function AdminPage() {
  const [tab, setTab] = useState<AdminTab>('Overview')
  const flights = useAppSelector((state) => state.flights.items)
  const announcements = useAppSelector((state) => state.announcements.items)
  const passengerCount = useAppSelector((state) => state.admin.passengerCount)
  const dispatch = useAppDispatch()
  const statusData = Object.entries(flights.reduce<Record<string, number>>((counts, flight) => {
    counts[flight.status] = (counts[flight.status] || 0) + 1
    return counts
  }, {})).map(([name, value]) => ({ name, value }))
  const terminalData = ['T1', 'T2', 'T3'].map((name) => ({ name, flights: flights.filter((flight) => flight.terminal === name).length }))
  const updateCount = (value: string) => {
    const count = Number(value)
    if (Number.isSafeInteger(count) && count >= 0) dispatch(adminActions.updatePassengerCount(count))
  }
  return (
    <main className="page-shell airport-page admin-page">
      <PageHeading eyebrow="LOCAL CONTENT TOOLKIT" title="Aerovia demo admin." description="Manage the fictional sample content in this browser session. Changes are local and are not published to a live airport." />
      <div className="admin-disclaimer"><CircleUserRound size={16} /> Demo administration has no authentication and must not be used for real operational data.</div>
      <div className="admin-tabs" role="tablist" aria-label="Admin sections">{(['Overview', 'Flights', 'Announcements'] as const).map((item) => <button key={item} role="tab" aria-selected={tab === item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}>{item}</button>)}</div>
      {tab === 'Overview' && <section className="admin-overview"><div className="admin-stat-grid"><article><small>LOCAL SAMPLE FLIGHTS</small><strong>{flights.length}</strong><span>All schedules are mock data</span></article><article><small>ACTIVE NOTICES</small><strong>{announcements.length}</strong><span>Local demonstration posts</span></article><article><small>PASSENGER COUNTER</small><label><input type="number" min="0" step="1" value={passengerCount} onChange={(event) => updateCount(event.target.value)} aria-label="Demo passenger count" /><span>Editable local estimate</span></label></article></div>
        <Suspense fallback={<div className="admin-chart-loading">Loading sample charts…</div>}><AdminCharts statusData={statusData} terminalData={terminalData} /></Suspense>
        <div className="admin-passenger-control"><div><span className="eyebrow-label">LOCAL DEMO METRIC</span><h2>Passenger estimate</h2><p>Adjust this illustrative number for the admin dashboard preview.</p></div><input type="number" min="0" step="1" value={passengerCount} onChange={(event) => updateCount(event.target.value)} aria-label="Adjust passenger estimate" /></div>
      </section>}
      {tab === 'Flights' && <AdminFlights flights={flights} />}
      {tab === 'Announcements' && <AdminAnnouncements announcements={announcements} />}
      <p className="demo-notice">{demoNotice} Admin changes are temporary and do not update any external service.</p>
    </main>
  )
}

function AdminFlights({ flights }: { flights: Flight[] }) {
  const dispatch = useAppDispatch()
  const { register, handleSubmit, reset, formState: { errors } } = useForm<AdminFlightForm>({
    resolver: zodResolver(adminFlightSchema),
    defaultValues: { number: '', destination: '', direction: 'departure', terminal: 'T1', scheduledTime: '' },
  })
  const addFlight = (values: AdminFlightForm) => {
    const number = values.number.toUpperCase().replaceAll(' ', '')
    if (flights.some((flight) => flight.number.toUpperCase().replaceAll(' ', '') === number)) {
      toast.error('That sample flight number already exists.')
      return
    }
    const airline = airlines[0]
    const direction = values.direction
    const flight: Flight = {
      id: `local-${direction}-${number}`,
      number,
      airlineCode: airline.code,
      airlineName: airline.name,
      direction,
      origin: direction === 'departure' ? airportCity : values.destination,
      destination: direction === 'departure' ? values.destination : airportCity,
      date: flights[0]?.date || '2026-01-15',
      scheduledTime: values.scheduledTime,
      estimatedTime: values.scheduledTime,
      terminal: values.terminal,
      checkIn: 'A01',
      gate: direction === 'departure' ? 'A01' : '—',
      baggage: direction === 'arrival' ? '01' : '—',
      status: 'Scheduled',
    }
    dispatch(flightActions.addFlight(flight))
    reset()
    toast.success('Sample flight added locally.')
  }
  return (
    <section className="admin-edit-section"><div className="admin-section-heading"><div><span className="eyebrow-label">SAMPLE SCHEDULE</span><h2>Manage demo flights</h2></div><span>{flights.length} flights</span></div>
      <form className="admin-add-form" onSubmit={handleSubmit(addFlight)} noValidate><label>Flight number<input {...register('number')} placeholder="AU205" />{errors.number && <small className="field-error">{errors.number.message}</small>}</label><label>City<input {...register('destination')} placeholder="Tokyo" />{errors.destination && <small className="field-error">{errors.destination.message}</small>}</label><label>Direction<select {...register('direction')}><option value="departure">Departure</option><option value="arrival">Arrival</option></select></label><label>Terminal<select {...register('terminal')}><option>T1</option><option>T2</option><option>T3</option></select></label><label>Time<input type="time" {...register('scheduledTime')} />{errors.scheduledTime && <small className="field-error">{errors.scheduledTime.message}</small>}</label><button className="primary-button"><Plus size={15} /> Add sample flight</button></form>
      <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Flight</th><th>Route</th><th>Terminal / gate</th><th>Status</th><th>Actions</th></tr></thead><tbody>{flights.slice(0, 40).map((flight) => <tr key={flight.id}><td><strong>{flight.number}</strong><small>{flight.airlineName}</small></td><td>{flight.origin} <span>→</span> {flight.destination}<small>{flight.date} · {flight.scheduledTime}</small></td><td>{flight.terminal} · {flight.gate}</td><td><select value={flight.status} aria-label={`Status for ${flight.number}`} onChange={(event) => dispatch(flightActions.updateFlight({ id: flight.id, status: event.target.value as FlightStatus }))}>{flightStatuses.map((status) => <option key={status}>{status}</option>)}</select></td><td><button className="admin-delete-button" aria-label={`Delete ${flight.number}`} onClick={() => dispatch(flightActions.deleteFlight(flight.id))}><Trash2 size={15} /></button></td></tr>)}</tbody></table></div>
    </section>
  )
}

function AdminAnnouncements({ announcements }: { announcements: { id: string; title: string; category: string; date: string; priority: 'Important' | 'Update' | 'Travel tip'; description: string }[] }) {
  const dispatch = useAppDispatch()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const addNotice = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const cleanTitle = title.trim()
    const cleanDescription = description.trim()
    if (cleanTitle.length < 3 || cleanDescription.length < 10) {
      toast.error('Use a title of 3+ characters and a description of 10+ characters.')
      return
    }
    dispatch(announcementActions.addAnnouncement({
      id: `notice-${Date.now()}`,
      title: cleanTitle,
      description: cleanDescription,
      category: 'Airport update',
      date: new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date()),
      priority: 'Update',
    }))
    setTitle('')
    setDescription('')
    toast.success('Demo notice added locally.')
  }
  return <section className="admin-edit-section"><div className="admin-section-heading"><div><span className="eyebrow-label">SAMPLE CONTENT</span><h2>Manage notices</h2></div><span>{announcements.length} notices</span></div><form className="admin-notice-form" onSubmit={addNotice}><label>Notice title<input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={90} required /></label><label>Description<textarea value={description} onChange={(event) => setDescription(event.target.value)} minLength={10} maxLength={500} required /></label><button className="primary-button"><Plus size={15} /> Add demo notice</button></form><div className="admin-notice-list">{announcements.map((item) => <article key={item.id}><span className="admin-notice-icon"><MessageSquareText size={16} /></span><div><strong>{item.title}</strong><small>{item.category} · {item.date}</small><p>{item.description}</p></div><button className="admin-delete-button" aria-label={`Delete notice ${item.title}`} onClick={() => dispatch(announcementActions.deleteAnnouncement(item.id))}><Trash2 size={15} /></button></article>)}</div></section>
}

