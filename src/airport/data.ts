import type {
  Airline,
  Announcement,
  AirportListing,
  AirportService,
  Destination,
  Facility,
  Flight,
  FlightStatus,
  ParkingOption,
  Terminal,
  TransportOption,
} from './types'

export const airportName = 'Aerovia International Airport'
export const airportCode = 'AUR'
export const airportCity = 'Aurelia Bay'
export const airportTagline = 'A better beginning to everywhere.'
export const demoNotice = 'Demonstration information only — not live airport operations.'

export const airlines: Airline[] = [
  { code: 'AU', name: 'Aurelia Air', country: 'Aurelia', terminal: 'T1', website: 'https://example.com/aurelia-air', contact: '+1 800 555 0140', description: 'The home carrier connecting Aurelia Bay with major cities across the world.' },
  { code: 'NS', name: 'Northstar Airways', country: 'Canada', terminal: 'T1', website: 'https://example.com/northstar', contact: '+1 800 555 0141', description: 'A full-service carrier with a focus on comfortable long-haul travel.' },
  { code: 'PA', name: 'Pacific Arc', country: 'Japan', terminal: 'T2', website: 'https://example.com/pacific-arc', contact: '+1 800 555 0142', description: 'Frequent regional and international services across the Pacific.' },
  { code: 'SV', name: 'Solstice Air', country: 'Australia', terminal: 'T2', website: 'https://example.com/solstice', contact: '+1 800 555 0143', description: 'A modern airline linking coastal destinations and global gateways.' },
  { code: 'BL', name: 'Blueleaf Airlines', country: 'United Kingdom', terminal: 'T3', website: 'https://example.com/blueleaf', contact: '+1 800 555 0144', description: 'International services with easy onward connections.' },
  { code: 'EM', name: 'Ember Airways', country: 'United Arab Emirates', terminal: 'T1', website: 'https://example.com/ember', contact: '+1 800 555 0145', description: 'A premium network carrier serving key business and leisure routes.' },
  { code: 'CR', name: 'Crescent Regional', country: 'Singapore', terminal: 'T2', website: 'https://example.com/crescent', contact: '+1 800 555 0146', description: 'Short-haul connections across Southeast Asia.' },
  { code: 'MT', name: 'Meridian Travel', country: 'Germany', terminal: 'T3', website: 'https://example.com/meridian', contact: '+1 800 555 0147', description: 'A European carrier with coordinated regional connections.' },
  { code: 'SK', name: 'SkyKind', country: 'India', terminal: 'T1', website: 'https://example.com/skykind', contact: '+1 800 555 0148', description: 'Friendly, frequent services for growing regional destinations.' },
  { code: 'OR', name: 'Orbit Airlines', country: 'United States', terminal: 'T3', website: 'https://example.com/orbit', contact: '+1 800 555 0149', description: 'A global route network built around convenient connections.' },
  { code: 'FI', name: 'Fjord International', country: 'Norway', terminal: 'T2', website: 'https://example.com/fjord', contact: '+1 800 555 0150', description: 'Long-haul and regional service with a Scandinavian welcome.' },
  { code: 'CL', name: 'Cloudline Express', country: 'South Korea', terminal: 'T1', website: 'https://example.com/cloudline', contact: '+1 800 555 0151', description: 'High-frequency services between major cities in East Asia.' },
]

export const destinations: Destination[] = [
  { id: 'tokyo', city: 'Tokyo', country: 'Japan', code: 'HND', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=85', airlines: ['PA', 'CR', 'AU'], direct: true, description: 'Discover a city where quiet gardens and bright city streets sit side by side.' },
  { id: 'singapore', city: 'Singapore', country: 'Singapore', code: 'SIN', image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=85', airlines: ['CR', 'AU', 'SK'], direct: true, description: 'A garden city known for design, dining, and easy onward connections.' },
  { id: 'london', city: 'London', country: 'United Kingdom', code: 'LHR', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=85', airlines: ['BL', 'MT', 'AU'], direct: true, description: 'Explore historic neighborhoods, world-class museums, and lively markets.' },
  { id: 'dubai', city: 'Dubai', country: 'United Arab Emirates', code: 'DXB', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85', airlines: ['EM', 'AU'], direct: true, description: 'A dynamic stopover city with striking architecture and desert escapes.' },
  { id: 'sydney', city: 'Sydney', country: 'Australia', code: 'SYD', image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=900&q=85', airlines: ['SV', 'AU'], direct: true, description: 'Harbor views, coastal walks, and a relaxed city rhythm.' },
  { id: 'paris', city: 'Paris', country: 'France', code: 'CDG', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=85', airlines: ['MT', 'BL', 'FI'], direct: true, description: 'A classic city break filled with culture, cafés, and river walks.' },
  { id: 'new-york', city: 'New York', country: 'United States', code: 'JFK', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=900&q=85', airlines: ['OR', 'NS', 'AU'], direct: true, description: 'A destination of neighborhoods, galleries, food, and big-city energy.' },
  { id: 'vancouver', city: 'Vancouver', country: 'Canada', code: 'YVR', image: 'https://images.unsplash.com/photo-1559511260-66a654ae982a?auto=format&fit=crop&w=900&q=85', airlines: ['NS', 'AU'], direct: true, description: 'A coastal city framed by forested mountains and ocean views.' },
  { id: 'seoul', city: 'Seoul', country: 'South Korea', code: 'ICN', image: 'https://images.unsplash.com/photo-1538485399081-7c8f6f7a3a43?auto=format&fit=crop&w=900&q=85', airlines: ['CL', 'PA', 'AU'], direct: true, description: 'A lively mix of contemporary culture, food, and historic districts.' },
  { id: 'mumbai', city: 'Mumbai', country: 'India', code: 'BOM', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=900&q=85', airlines: ['SK', 'AU'], direct: true, description: 'A vibrant waterfront metropolis with a rich arts and food scene.' },
  { id: 'frankfurt', city: 'Frankfurt', country: 'Germany', code: 'FRA', image: 'https://images.unsplash.com/photo-1528728329032-2972f65dfb3f?auto=format&fit=crop&w=900&q=85', airlines: ['MT', 'FI', 'BL'], direct: true, description: 'A modern city break and a convenient gateway to central Europe.' },
  { id: 'oslo', city: 'Oslo', country: 'Norway', code: 'OSL', image: 'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?auto=format&fit=crop&w=900&q=85', airlines: ['FI', 'NS'], direct: true, description: 'A calm Nordic capital with waterfront neighborhoods and nearby nature.' },
  { id: 'bangkok', city: 'Bangkok', country: 'Thailand', code: 'BKK', image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=900&q=85', airlines: ['CR', 'SK', 'PA'], direct: true, description: 'A colorful city of street food, temples, and night markets.' },
  { id: 'auckland', city: 'Auckland', country: 'New Zealand', code: 'AKL', image: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=900&q=85', airlines: ['SV', 'AU'], direct: false, description: 'A relaxed harbor city and a starting point for island adventures.' },
  { id: 'rome', city: 'Rome', country: 'Italy', code: 'FCO', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=900&q=85', airlines: ['MT', 'BL'], direct: false, description: 'Historic streets, neighborhood trattorias, and landmark architecture.' },
  { id: 'doha', city: 'Doha', country: 'Qatar', code: 'DOH', image: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?auto=format&fit=crop&w=900&q=85', airlines: ['EM', 'AU'], direct: true, description: 'A contemporary cultural destination with a growing waterfront.' },
]

export const terminals: Terminal[] = [
  { id: 'T1', name: 'Terminal One', description: 'International departures, premium lounges, and the central concourse.', checkIn: 'Rows A–F', gates: 'A01–A18', concourse: 'North Concourse' },
  { id: 'T2', name: 'Terminal Two', description: 'Regional travel, family facilities, and a garden-inspired departures hall.', checkIn: 'Rows G–L', gates: 'B01–B16', concourse: 'Garden Concourse' },
  { id: 'T3', name: 'Terminal Three', description: 'Long-haul partners, quiet spaces, and direct rail connections.', checkIn: 'Rows M–R', gates: 'C01–C20', concourse: 'Sky Concourse' },
]

const facilitySeeds = [
  ['Check-in Hall A', 'Check-in', 'T1', 'Level 3 · Row A', 'International check-in desks for selected airlines.', 'Daily · 04:00–23:00'],
  ['Check-in Hall G', 'Check-in', 'T2', 'Level 3 · Row G', 'Regional airline counters and self-service bag drop.', 'Daily · 04:30–22:00'],
  ['Check-in Hall M', 'Check-in', 'T3', 'Level 3 · Row M', 'Partner airline check-in and assisted service desks.', 'Daily · 05:00–23:00'],
  ['Central Security', 'Security', 'T1', 'Level 3 · East', 'Passenger screening checkpoint for the north concourse.', 'Daily · 24 hours'],
  ['Garden Security', 'Security', 'T2', 'Level 3 · Centre', 'Passenger screening checkpoint beside the garden hall.', 'Daily · 04:00–23:00'],
  ['Sky Security', 'Security', 'T3', 'Level 3 · West', 'Passenger screening checkpoint for long-haul departures.', 'Daily · 04:00–23:00'],
  ['Departure Immigration', 'Immigration', 'T1', 'Level 3 · South', 'Departure processing area. Allow time for required checks.', 'Daily · 24 hours'],
  ['Arrivals Immigration', 'Immigration', 'T2', 'Level 1 · East', 'Arrival processing area for international passengers.', 'Daily · 24 hours'],
  ['Gate A06', 'Gate', 'T1', 'Level 3 · North Concourse', 'Boarding area for selected international flights.', 'Flight dependent'],
  ['Gate A14', 'Gate', 'T1', 'Level 3 · North Concourse', 'Boarding area with accessible seating nearby.', 'Flight dependent'],
  ['Gate B03', 'Gate', 'T2', 'Level 3 · Garden Concourse', 'Regional boarding area beside the family lounge.', 'Flight dependent'],
  ['Gate B11', 'Gate', 'T2', 'Level 3 · Garden Concourse', 'Regional boarding area with nearby dining.', 'Flight dependent'],
  ['Gate C08', 'Gate', 'T3', 'Level 3 · Sky Concourse', 'Long-haul boarding area close to the quiet room.', 'Flight dependent'],
  ['Gate C17', 'Gate', 'T3', 'Level 3 · Sky Concourse', 'Long-haul boarding area with a step-free route.', 'Flight dependent'],
  ['Baggage Hall 1', 'Baggage', 'T1', 'Level 1 · Carousel 1–5', 'Baggage reclaim area for selected arriving flights.', 'Flight dependent'],
  ['Baggage Hall 2', 'Baggage', 'T2', 'Level 1 · Carousel 6–10', 'Regional baggage reclaim and oversized items.', 'Flight dependent'],
  ['Baggage Hall 3', 'Baggage', 'T3', 'Level 1 · Carousel 11–16', 'International baggage reclaim and assistance point.', 'Flight dependent'],
  ['Aurelia Lounge', 'Lounge', 'T1', 'Level 3 · A12', 'Quiet seating, refreshments, and work areas.', 'Daily · 05:00–22:00'],
  ['Garden Lounge', 'Lounge', 'T2', 'Level 3 · B08', 'Relaxed seating with views over the indoor garden.', 'Daily · 05:00–21:30'],
  ['Sky Lounge', 'Lounge', 'T3', 'Level 3 · C10', 'A calm space for long-haul passengers.', 'Daily · 05:00–23:00'],
  ['Family Restroom', 'Restroom', 'T1', 'Level 2 · Centre', 'Accessible family facilities and baby changing.', 'Daily · 24 hours'],
  ['Garden Restroom', 'Restroom', 'T2', 'Level 3 · B06', 'Accessible facilities beside the central garden.', 'Daily · 24 hours'],
  ['Terminal Medical Centre', 'Medical', 'T1', 'Level 2 · East', 'First-aid and general passenger assistance.', 'Daily · 06:00–22:00'],
  ['Information Desk', 'Information', 'T1', 'Level 2 · Central Hall', 'Airport information and passenger assistance.', 'Daily · 24 hours'],
  ['Information Desk', 'Information', 'T3', 'Level 1 · Arrivals', 'Arrival help point near the terminal exit.', 'Daily · 24 hours'],
  ['ATM & Currency', 'ATM', 'T2', 'Level 2 · West', 'Cash machines and demonstration currency service point.', 'Daily · 24 hours'],
  ['The Brass Compass', 'Dining', 'T1', 'Level 3 · A08', 'Sample restaurant beside the north concourse.', 'Daily · 06:00–22:00'],
  ['Aurelia Duty Free', 'Shopping', 'T1', 'Level 3 · A10', 'Sample travel retail and gift shop.', 'Daily · 05:00–23:00'],
  ['Cloud Nine Coffee', 'Dining', 'T2', 'Level 3 · B04', 'Sample café near the garden concourse.', 'Daily · 05:00–21:00'],
  ['Carry On & Co.', 'Shopping', 'T2', 'Level 3 · B02', 'Sample travel essentials shop.', 'Daily · 05:00–22:00'],
  ['Juniper Kitchen', 'Dining', 'T3', 'Level 3 · C11', 'Sample restaurant beside the sky concourse.', 'Daily · 06:00–23:00'],
  ['Little Atlas Gifts', 'Shopping', 'T3', 'Level 3 · C06', 'Sample gifts and souvenirs shop.', 'Daily · 06:00–22:00'],
] as const

export const facilities: Facility[] = facilitySeeds.map(([name, category, terminal, location, description, hours], index) => {
  const row = Math.floor(index / 7)
  const column = index % 7
  const position: [number, number] = [14 + row * 18, 16 + column * 27]
  return { id: `facility-${index + 1}`, name, category, terminal, location, description, hours, position }
})

export const listings: AirportListing[] = [
  { id: 'dine-1', name: 'The Brass Compass', kind: 'Dining', category: 'Restaurant', terminal: 'T1', location: 'Level 3 · A08', hours: '06:00–22:00', price: '$$', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80', description: 'Seasonal plates and a relaxed sit-down setting.' },
  { id: 'dine-2', name: 'Cloud Nine Coffee', kind: 'Dining', category: 'Cafe', terminal: 'T2', location: 'Level 3 · B04', hours: '05:00–21:00', price: '$', image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80', description: 'Coffee, tea, and fresh pastries for the journey ahead.' },
  { id: 'dine-3', name: 'Juniper Kitchen', kind: 'Dining', category: 'International', terminal: 'T3', location: 'Level 3 · C11', hours: '06:00–23:00', price: '$$', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80', description: 'A seasonal menu inspired by flavors from around the world.' },
  { id: 'dine-4', name: 'Green Table', kind: 'Dining', category: 'Vegetarian', terminal: 'T1', location: 'Level 2 · West', hours: '07:00–20:00', price: '$$', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80', description: 'Fresh bowls, vegetarian favorites, and lighter meals.' },
  { id: 'dine-5', name: 'Little Gate Bakery', kind: 'Dining', category: 'Bakery', terminal: 'T2', location: 'Level 3 · B12', hours: '05:30–20:00', price: '$', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80', description: 'Baked treats, sandwiches, and takeaway snacks.' },
  { id: 'dine-6', name: 'Harbor Noodle Bar', kind: 'Dining', category: 'Asian', terminal: 'T3', location: 'Level 3 · C04', hours: '11:00–22:00', price: '$$', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80', description: 'Comforting noodle dishes made for a quick stop.' },
  { id: 'dine-7', name: 'Aurelia Market Café', kind: 'Dining', category: 'Cafe', terminal: 'T1', location: 'Level 2 · Arrivals', hours: '06:00–22:30', price: '$', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80', description: 'A bright café for arrivals, meet-ups, and coffee breaks.' },
  { id: 'dine-8', name: 'Night Flight Bites', kind: 'Dining', category: 'Quick service', terminal: 'T3', location: 'Level 3 · C16', hours: '10:00–01:00', price: '$', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80', description: 'Easy-to-carry meals and late-evening refreshments.' },
  { id: 'shop-1', name: 'Aurelia Duty Free', kind: 'Shopping', category: 'Duty free', terminal: 'T1', location: 'Level 3 · A10', hours: '05:00–23:00', price: '$$', image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=800&q=80', description: 'Travel retail, gifts, and selected fragrance collections.' },
  { id: 'shop-2', name: 'Carry On & Co.', kind: 'Shopping', category: 'Travel essentials', terminal: 'T2', location: 'Level 3 · B02', hours: '05:00–22:00', price: '$$', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80', description: 'Useful travel accessories and last-minute essentials.' },
  { id: 'shop-3', name: 'Little Atlas Gifts', kind: 'Shopping', category: 'Gifts', terminal: 'T3', location: 'Level 3 · C06', hours: '06:00–22:00', price: '$$', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80', description: 'Thoughtful souvenirs and locally inspired gifts.' },
  { id: 'shop-4', name: 'Modern Form', kind: 'Shopping', category: 'Fashion', terminal: 'T1', location: 'Level 3 · A15', hours: '06:00–21:00', price: '$$$', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80', description: 'A curated selection of travel-friendly apparel.' },
  { id: 'shop-5', name: 'Pocket Tech', kind: 'Shopping', category: 'Electronics', terminal: 'T2', location: 'Level 2 · East', hours: '06:00–21:00', price: '$$', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80', description: 'Chargers, adapters, audio, and small travel tech.' },
  { id: 'shop-6', name: 'The Reading Room', kind: 'Shopping', category: 'Books', terminal: 'T3', location: 'Level 3 · C13', hours: '06:00–22:00', price: '$', image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80', description: 'Books, magazines, and easy reads for the flight.' },
  { id: 'shop-7', name: 'Bayview Convenience', kind: 'Shopping', category: 'Convenience', terminal: 'T1', location: 'Level 1 · Arrivals', hours: '24 hours', price: '$', image: 'https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=800&q=80', description: 'Snacks, toiletries, and everyday items for arrivals.' },
]

export const airportServices: AirportService[] = [
  { id: 'help', name: 'Information desks', category: 'Passenger assistance', terminal: 'T1 · T2 · T3', location: 'Central halls and arrivals', hours: '24 hours', description: 'Find your way, ask about airport services, or get help with general passenger questions.' },
  { id: 'wheelchair', name: 'Mobility assistance', category: 'Passenger assistance', terminal: 'All terminals', location: 'Request at your airline check-in desk', hours: 'Flight dependent', description: 'Passengers who need mobility support should arrange assistance with their airline before travel.' },
  { id: 'lost-found', name: 'Lost property', category: 'Passenger assistance', terminal: 'T1', location: 'Level 2 · Information Desk', hours: 'Daily · 08:00–20:00', description: 'A demonstration contact point for items misplaced in public airport areas.' },
  { id: 'medical', name: 'Medical centre', category: 'Passenger assistance', terminal: 'T1', location: 'Level 2 · East', hours: 'Daily · 06:00–22:00', description: 'First-aid support and general assistance for travelers.' },
  { id: 'baby-care', name: 'Baby care rooms', category: 'Passenger convenience', terminal: 'All terminals', location: 'Near family restrooms', hours: '24 hours', description: 'Private family facilities with changing areas and comfortable seating.' },
  { id: 'wifi', name: 'Airport Wi-Fi', category: 'Passenger convenience', terminal: 'All terminals', location: 'Throughout public areas', hours: '24 hours', description: 'Complimentary Wi-Fi is available in public passenger areas.' },
  { id: 'charging', name: 'Charging points', category: 'Passenger convenience', terminal: 'All terminals', location: 'Seating areas and gates', hours: '24 hours', description: 'Power outlets and USB charging points are available around the terminals.' },
  { id: 'work-lounge', name: 'Quiet work lounge', category: 'Business services', terminal: 'T3', location: 'Level 3 · C10', hours: 'Daily · 05:00–23:00', description: 'A calm place to work, recharge, and prepare for the next part of your journey.' },
  { id: 'baggage-help', name: 'Baggage assistance', category: 'Passenger convenience', terminal: 'T1 · T2 · T3', location: 'Near baggage claim', hours: 'Flight dependent', description: 'For checked-bag questions, contact your airline baggage service desk.' },
]

export const transportOptions: TransportOption[] = [
  { id: 'rail', name: 'Aurelia Express', mode: 'Train', pickup: 'T3 · Level 1', destination: 'Central Station', time: '28 min', price: '$12–18', terminal: 'T3', description: 'Frequent rail service connects the airport with the city center.' },
  { id: 'metro', name: 'Metro Line A', mode: 'Metro', pickup: 'T2 · Level 1', destination: 'Harbor District', time: '35 min', price: '$4–7', terminal: 'T2', description: 'A budget-friendly route with stops across the central neighborhoods.' },
  { id: 'bus', name: 'Airport City Bus', mode: 'Bus', pickup: 'T1 · Ground transport', destination: 'Central Station', time: '45–60 min', price: '$6–10', terminal: 'T1', description: 'A direct coach service with room for luggage.' },
  { id: 'taxi', name: 'Official taxi rank', mode: 'Taxi', pickup: 'Arrivals · curbside', destination: 'Citywide', time: '25–50 min', price: '$35–65', terminal: 'All terminals', description: 'Use the signed taxi rank outside the arrivals hall.' },
  { id: 'rideshare', name: 'Ride-hailing pickup', mode: 'Ride-hailing', pickup: 'T2 · Garage Level 2', destination: 'Citywide', time: '25–50 min', price: '$25–55', terminal: 'T2', description: 'Follow terminal signs to the designated app-based pickup zone.' },
  { id: 'rental', name: 'Car rental center', mode: 'Car rental', pickup: 'T1 · Level 1', destination: 'Rental car center', time: '10 min shuttle', price: 'From $45/day', terminal: 'T1', description: 'A courtesy shuttle connects the terminals to the rental desk area.' },
  { id: 'hotel', name: 'Hotel shuttle zone', mode: 'Hotel shuttle', pickup: 'T3 · Ground transport', destination: 'Partner hotels', time: '15–40 min', price: 'Varies', terminal: 'T3', description: 'Hotel-operated shuttles use signed pickup bays.' },
]

export const parkingOptions: ParkingOption[] = [
  { id: 'short', name: 'Short stay', rate: 5, unit: 'hour', distance: '2–4 min walk', capacity: '1,200 spaces · sample availability', description: 'A convenient option for quick visits and passenger drop-off.' },
  { id: 'long', name: 'Long stay', rate: 28, unit: 'day', distance: '8 min shuttle', capacity: '3,800 spaces · sample availability', description: 'A value-oriented choice for multi-day trips.' },
  { id: 'premium', name: 'Premium parking', rate: 9, unit: 'hour', distance: '1 min walk', capacity: '420 spaces · sample availability', description: 'Covered spaces close to terminal entrances.' },
  { id: 'accessible', name: 'Accessible parking', rate: 5, unit: 'hour', distance: 'Near terminal lifts', capacity: '180 spaces · sample availability', description: 'Designated accessible spaces with step-free terminal access.' },
]

export const announcements: Announcement[] = [
  { id: 'notice-1', title: 'Allow extra time during the evening peak', category: 'Passenger advisory', date: 'Today · 09:00', priority: 'Important', description: 'Our sample guidance recommends arriving with time for airline check-in, security, and your gate journey. Confirm exact timings with your airline.' },
  { id: 'notice-2', title: 'Terminal Two garden walkway refresh', category: 'Terminal update', date: 'Today · 07:30', priority: 'Update', description: 'A refreshed seating area near the Garden Concourse is represented in this demonstration.' },
  { id: 'notice-3', title: 'Rail service information', category: 'Transport', date: 'Yesterday · 16:15', priority: 'Update', description: 'Transport schedules and prices shown on this site are sample information. Check the operator for current service details.' },
  { id: 'notice-4', title: 'Travel light through the terminal', category: 'Travel tip', date: 'Dec 03 · 11:20', priority: 'Travel tip', description: 'Keep essential documents easy to reach and confirm baggage rules with your airline before leaving for the airport.' },
  { id: 'notice-5', title: 'Family assistance points', category: 'Passenger services', date: 'Dec 02 · 14:10', priority: 'Update', description: 'Family restrooms and information desks are shown as illustrative locations in the terminal guide.' },
]

export const flightStatuses: FlightStatus[] = ['Scheduled', 'Check-in Open', 'Boarding', 'Departed', 'Landed', 'Delayed', 'Cancelled']

function localDate(offset: number) {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function timeFromMinutes(minutes: number) {
  const normalized = ((minutes % 1440) + 1440) % 1440
  return `${String(Math.floor(normalized / 60)).padStart(2, '0')}:${String(normalized % 60).padStart(2, '0')}`
}

export const flights: Flight[] = Array.from({ length: 60 }, (_, index) => {
  const airline = airlines[index % airlines.length]
  const destination = destinations[(index * 5 + Math.floor(index / 3)) % destinations.length]
  const direction = index % 2 === 0 ? 'departure' : 'arrival'
  const status = flightStatuses[index % flightStatuses.length]
  const scheduledMinutes = 300 + ((index * 37) % 1080)
  const terminal = `T${(index % 3) + 1}`
  const gateLetter = terminal === 'T1' ? 'A' : terminal === 'T2' ? 'B' : 'C'
  const origin = direction === 'arrival' ? destination.city : airportCity
  const arrivalDestination = direction === 'arrival' ? airportCity : destination.city
  return {
    id: `flight-${index + 1}`,
    number: `${airline.code}${210 + index}`,
    airlineCode: airline.code,
    airlineName: airline.name,
    direction,
    origin,
    destination: arrivalDestination,
    date: localDate((index % 3) - 1),
    scheduledTime: timeFromMinutes(scheduledMinutes),
    estimatedTime: timeFromMinutes(scheduledMinutes + (status === 'Delayed' ? 25 : status === 'Boarding' ? 8 : 0)),
    terminal,
    checkIn: `${String.fromCharCode(65 + (index % 12))}${index % 2 === 0 ? '01–12' : '13–24'}`,
    gate: `${gateLetter}${String(index % 18 + 1).padStart(2, '0')}`,
    baggage: `${index % 12 + 1}`,
    status,
  }
})
