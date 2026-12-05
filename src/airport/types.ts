export type FlightDirection = 'departure' | 'arrival'
export type FlightStatus = 'Scheduled' | 'Check-in Open' | 'Boarding' | 'Departed' | 'Landed' | 'Delayed' | 'Cancelled'

export type Flight = {
  id: string
  number: string
  airlineCode: string
  airlineName: string
  direction: FlightDirection
  origin: string
  destination: string
  date: string
  scheduledTime: string
  estimatedTime: string
  terminal: string
  checkIn: string
  gate: string
  baggage: string
  status: FlightStatus
}

export type Airline = {
  code: string
  name: string
  country: string
  terminal: string
  website: string
  contact: string
  description: string
}

export type Destination = {
  id: string
  city: string
  country: string
  code: string
  image: string
  airlines: string[]
  direct: boolean
  description: string
}

export type Terminal = {
  id: string
  name: string
  description: string
  checkIn: string
  gates: string
  concourse: string
}

export type FacilityCategory =
  | 'Check-in'
  | 'Security'
  | 'Immigration'
  | 'Gate'
  | 'Baggage'
  | 'Dining'
  | 'Shopping'
  | 'Lounge'
  | 'Restroom'
  | 'Medical'
  | 'Information'
  | 'ATM'

export type Facility = {
  id: string
  name: string
  category: FacilityCategory
  terminal: string
  location: string
  description: string
  hours: string
  position: [number, number]
}

export type AirportListing = {
  id: string
  name: string
  kind: 'Dining' | 'Shopping'
  category: string
  terminal: string
  location: string
  hours: string
  price: string
  image: string
  description: string
}

export type AirportService = {
  id: string
  name: string
  category: string
  terminal: string
  location: string
  hours: string
  description: string
}

export type TransportOption = {
  id: string
  name: string
  mode: string
  pickup: string
  destination: string
  time: string
  price: string
  terminal: string
  description: string
}

export type ParkingOption = {
  id: string
  name: string
  rate: number
  unit: 'hour' | 'day'
  distance: string
  capacity: string
  description: string
}

export type Announcement = {
  id: string
  title: string
  category: string
  date: string
  priority: 'Important' | 'Update' | 'Travel tip'
  description: string
}
