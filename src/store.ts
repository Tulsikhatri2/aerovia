import { configureStore, createSlice, type Middleware, type PayloadAction } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import { announcements, airportServices, airlines, destinations, facilities, flights, parkingOptions, terminals, transportOptions } from './airport/data'
import type { Airline, Announcement, AirportService, Facility, Flight, FlightStatus, ParkingOption, Terminal, TransportOption } from './airport/types'

export type PassengerProfile = {
  id: string
  name: string
  email: string
  homeCity: string
  notifications: boolean
}

function readStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) as T : fallback
  } catch (error) {
    console.error(`Could not read airport demo data from localStorage key "${key}".`, error)
    return fallback
  }
}

function readStringArray(key: string) {
  const parsed = readStorage<unknown>(key, [])
  return Array.isArray(parsed) && parsed.every((value): value is string => typeof value === 'string') ? parsed : []
}

function readProfile(): PassengerProfile | null {
  const profile = readStorage<unknown>('aurelia:profile', null)
  if (typeof profile !== 'object' || profile === null) return null
  const candidate = profile as Record<string, unknown>
  if (typeof candidate.id !== 'string' || typeof candidate.name !== 'string' || typeof candidate.email !== 'string') return null
  return {
    id: candidate.id,
    name: candidate.name,
    email: candidate.email,
    homeCity: typeof candidate.homeCity === 'string' ? candidate.homeCity : '',
    notifications: candidate.notifications !== false,
  }
}

const flightSlice = createSlice({
  name: 'flights',
  initialState: { items: flights, demoMode: false },
  reducers: {
    updateFlight(state, action: PayloadAction<Partial<Flight> & Pick<Flight, 'id'>>) {
      const current = state.items.find((flight) => flight.id === action.payload.id)
      if (current) Object.assign(current, action.payload)
    },
    addFlight(state, action: PayloadAction<Flight>) {
      state.items.unshift(action.payload)
    },
    deleteFlight(state, action: PayloadAction<string>) {
      state.items = state.items.filter((flight) => flight.id !== action.payload)
    },
    setDemoMode(state, action: PayloadAction<boolean>) {
      state.demoMode = action.payload
    },
    cycleDemoStatuses(state) {
      const statuses: FlightStatus[] = ['Scheduled', 'Check-in Open', 'Boarding', 'Departed', 'Landed', 'Delayed']
      state.items = state.items.map((flight, index) => {
        if (index % 4 !== 0 || flight.status === 'Cancelled') return flight
        const statusIndex = statuses.indexOf(flight.status)
        return { ...flight, status: statuses[(statusIndex + 1 + statuses.length) % statuses.length] }
      })
    },
  },
})

const airlineSlice = createSlice({
  name: 'airlines',
  initialState: { items: airlines },
  reducers: {
    addAirline(state, action: PayloadAction<Airline>) {
      state.items.push(action.payload)
    },
    updateAirline(state, action: PayloadAction<Airline>) {
      const index = state.items.findIndex((airline) => airline.code === action.payload.code)
      if (index >= 0) state.items[index] = action.payload
    },
    deleteAirline(state, action: PayloadAction<string>) {
      state.items = state.items.filter((airline) => airline.code !== action.payload)
    },
  },
})

const terminalSlice = createSlice({
  name: 'terminals',
  initialState: { items: terminals },
  reducers: {
    addTerminal(state, action: PayloadAction<Terminal>) {
      state.items.push(action.payload)
    },
  },
})

const facilitySlice = createSlice({
  name: 'facilities',
  initialState: { items: facilities },
  reducers: {
    addFacility(state, action: PayloadAction<Facility>) {
      state.items.push(action.payload)
    },
    updateFacility(state, action: PayloadAction<Facility>) {
      const index = state.items.findIndex((facility) => facility.id === action.payload.id)
      if (index >= 0) state.items[index] = action.payload
    },
    deleteFacility(state, action: PayloadAction<string>) {
      state.items = state.items.filter((facility) => facility.id !== action.payload)
    },
  },
})

const serviceSlice = createSlice({
  name: 'services',
  initialState: { items: airportServices },
  reducers: {
    addService(state, action: PayloadAction<AirportService>) {
      state.items.push(action.payload)
    },
  },
})

const transportSlice = createSlice({
  name: 'transport',
  initialState: { items: transportOptions },
  reducers: {
    addTransport(state, action: PayloadAction<TransportOption>) {
      state.items.push(action.payload)
    },
  },
})

const parkingSlice = createSlice({
  name: 'parking',
  initialState: { items: parkingOptions, selectedOptionId: 'short' },
  reducers: {
    setParkingOption(state, action: PayloadAction<string>) {
      state.selectedOptionId = action.payload
    },
    addParkingOption(state, action: PayloadAction<ParkingOption>) {
      state.items.push(action.payload)
    },
  },
})

const announcementSlice = createSlice({
  name: 'announcements',
  initialState: { items: announcements },
  reducers: {
    addAnnouncement(state, action: PayloadAction<Announcement>) {
      state.items.unshift(action.payload)
    },
    deleteAnnouncement(state, action: PayloadAction<string>) {
      state.items = state.items.filter((announcement) => announcement.id !== action.payload)
    },
  },
})

const userSlice = createSlice({
  name: 'user',
  initialState: { profile: readProfile() },
  reducers: {
    signInDemo(state, action: PayloadAction<PassengerProfile>) {
      state.profile = action.payload
    },
    updateProfile(state, action: PayloadAction<Partial<PassengerProfile>>) {
      if (state.profile) state.profile = { ...state.profile, ...action.payload }
    },
    signOutDemo(state) {
      state.profile = null
    },
  },
})

const savedFlightsSlice = createSlice({
  name: 'savedFlights',
  initialState: {
    flightIds: readStringArray('aurelia:saved-flights'),
    destinationIds: readStringArray('aurelia:saved-destinations'),
  },
  reducers: {
    toggleSavedFlight(state, action: PayloadAction<string>) {
      state.flightIds = state.flightIds.includes(action.payload)
        ? state.flightIds.filter((id) => id !== action.payload)
        : [...state.flightIds, action.payload]
    },
    toggleSavedDestination(state, action: PayloadAction<string>) {
      state.destinationIds = state.destinationIds.includes(action.payload)
        ? state.destinationIds.filter((id) => id !== action.payload)
        : [...state.destinationIds, action.payload]
    },
  },
})

const destinationSlice = createSlice({
  name: 'destinations',
  initialState: { items: destinations },
  reducers: {},
})

const adminSlice = createSlice({
  name: 'admin',
  initialState: { passengerCount: 28400, lastUpdated: 'Local demo' },
  reducers: {
    updatePassengerCount(state, action: PayloadAction<number>) {
      state.passengerCount = action.payload
    },
  },
})

const uiSlice = createSlice({
  name: 'ui',
  initialState: { mobileMenuOpen: false, selectedFlightId: null as string | null },
  reducers: {
    setMobileMenuOpen(state, action: PayloadAction<boolean>) {
      state.mobileMenuOpen = action.payload
    },
    setSelectedFlightId(state, action: PayloadAction<string | null>) {
      state.selectedFlightId = action.payload
    },
  },
})

const persistPassengerData: Middleware = (api) => (next) => (action) => {
  const result = next(action)
  if (typeof action === 'object' && action !== null && 'type' in action && typeof action.type === 'string') {
    const type = action.type
    if (type.startsWith('savedFlights/') || type.startsWith('user/')) {
      const state = api.getState() as RootState
      try {
        localStorage.setItem('aurelia:saved-flights', JSON.stringify(state.savedFlights.flightIds))
        localStorage.setItem('aurelia:saved-destinations', JSON.stringify(state.savedFlights.destinationIds))
        if (state.user.profile) localStorage.setItem('aurelia:profile', JSON.stringify(state.user.profile))
        else localStorage.removeItem('aurelia:profile')
      } catch (error) {
        console.error('Could not save passenger demo preferences to localStorage.', error)
      }
    }
  }
  return result
}

export const store = configureStore({
  reducer: {
    flights: flightSlice.reducer,
    airlines: airlineSlice.reducer,
    terminals: terminalSlice.reducer,
    facilities: facilitySlice.reducer,
    services: serviceSlice.reducer,
    transport: transportSlice.reducer,
    parking: parkingSlice.reducer,
    announcements: announcementSlice.reducer,
    user: userSlice.reducer,
    savedFlights: savedFlightsSlice.reducer,
    destinations: destinationSlice.reducer,
    admin: adminSlice.reducer,
    ui: uiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(persistPassengerData),
})

export const flightActions = flightSlice.actions
export const airlineActions = airlineSlice.actions
export const terminalActions = terminalSlice.actions
export const facilityActions = facilitySlice.actions
export const serviceActions = serviceSlice.actions
export const transportActions = transportSlice.actions
export const parkingActions = parkingSlice.actions
export const announcementActions = announcementSlice.actions
export const userActions = userSlice.actions
export const savedFlightActions = savedFlightsSlice.actions
export const adminActions = adminSlice.actions
export const uiActions = uiSlice.actions
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
