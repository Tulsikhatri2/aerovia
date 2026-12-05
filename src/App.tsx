import { lazy, Suspense } from 'react'
import { ArrowLeft, Plane } from 'lucide-react'
import { Link, Route, Routes } from 'react-router-dom'
import AirportLayout from './airport/AirportLayout'

const HomePage = lazy(() => import('./airport/pages/HomePage'))
const FlightsPage = lazy(() => import('./airport/pages/FlightPages').then((pages) => ({ default: pages.FlightsPage })))
const FlightDetailsPage = lazy(() => import('./airport/pages/FlightPages').then((pages) => ({ default: pages.FlightDetailsPage })))
const FlightBoardPage = lazy(() => import('./airport/pages/FlightPages').then((pages) => ({ default: pages.FlightBoardPage })))
const AirlinesPage = lazy(() => import('./airport/pages/ExplorePages').then((pages) => ({ default: pages.AirlinesPage })))
const AirlineDetailsPage = lazy(() => import('./airport/pages/ExplorePages').then((pages) => ({ default: pages.AirlineDetailsPage })))
const DestinationsPage = lazy(() => import('./airport/pages/ExplorePages').then((pages) => ({ default: pages.DestinationsPage })))
const DestinationDetailsPage = lazy(() => import('./airport/pages/ExplorePages').then((pages) => ({ default: pages.DestinationDetailsPage })))
const TerminalGuidePage = lazy(() => import('./airport/pages/ExplorePages').then((pages) => ({ default: pages.TerminalGuidePage })))
const ServicesPage = lazy(() => import('./airport/pages/ServicePages').then((pages) => ({ default: pages.ServicesPage })))
const ShopsDiningPage = lazy(() => import('./airport/pages/ServicePages').then((pages) => ({ default: pages.ShopsDiningPage })))
const ParkingPage = lazy(() => import('./airport/pages/ServicePages').then((pages) => ({ default: pages.ParkingPage })))
const TransportPage = lazy(() => import('./airport/pages/ServicePages').then((pages) => ({ default: pages.TransportPage })))
const TravelInformationPage = lazy(() => import('./airport/pages/ServicePages').then((pages) => ({ default: pages.TravelInformationPage })))
const BaggageGuidePage = lazy(() => import('./airport/pages/ServicePages').then((pages) => ({ default: pages.BaggageGuidePage })))
const AnnouncementsPage = lazy(() => import('./airport/pages/ServicePages').then((pages) => ({ default: pages.AnnouncementsPage })))
const AboutPage = lazy(() => import('./airport/pages/ServicePages').then((pages) => ({ default: pages.AboutPage })))
const AccountPage = lazy(() => import('./airport/pages/PassengerPages').then((pages) => ({ default: pages.AccountPage })))
const ContactPage = lazy(() => import('./airport/pages/PassengerPages').then((pages) => ({ default: pages.ContactPage })))
const AdminPage = lazy(() => import('./airport/pages/PassengerPages').then((pages) => ({ default: pages.AdminPage })))

function PageLoader() {
  return <div className="page-loading" role="status"><span className="brand-mark"><Plane size={16} /></span><span>Preparing your journey…</span></div>
}

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <span className="not-found-plane"><Plane size={27} /></span>
      <span className="eyebrow-label">AEROVIA / ROUTE NOT FOUND</span>
      <h1>This page missed its connection.</h1>
      <p>The address may have changed, or this sample page may not exist.</p>
      <Link to="/" className="primary-button"><ArrowLeft size={15} /> Return to the airport</Link>
    </main>
  )
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<AirportLayout />}>
          <Route index element={<HomePage />} />
          <Route path="flights/departures" element={<FlightsPage direction="departure" />} />
          <Route path="flights/arrivals" element={<FlightsPage direction="arrival" />} />
          <Route path="flights/:flightId" element={<FlightDetailsPage />} />
          <Route path="flight-board" element={<FlightBoardPage />} />
          <Route path="airlines" element={<AirlinesPage />} />
          <Route path="airlines/:code" element={<AirlineDetailsPage />} />
          <Route path="destinations" element={<DestinationsPage />} />
          <Route path="destinations/:destinationId" element={<DestinationDetailsPage />} />
          <Route path="terminal" element={<TerminalGuidePage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="shops-dining" element={<ShopsDiningPage />} />
          <Route path="parking" element={<ParkingPage />} />
          <Route path="transport" element={<TransportPage />} />
          <Route path="travel-info" element={<TravelInformationPage />} />
          <Route path="baggage" element={<BaggageGuidePage />} />
          <Route path="announcements" element={<AnnouncementsPage />} />
          <Route path="account" element={<AccountPage />} />
          <Route path="account/saved" element={<AccountPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="admin" element={<AdminPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
