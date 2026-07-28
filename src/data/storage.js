import { barbers, services, styles } from './seed'
import { todayISO, addDays } from '../utils/slots'

const KEYS = {
  barbers: 'sharper_barbers',
  services: 'sharper_services',
  styles: 'sharper_styles',
  bookings: 'sharper_bookings',
  usual: 'sharper_usual',
}

function baseBooking(overrides) {
  return {
    notes: '',
    referencePhoto: null,
    tip: null,
    tipAmount: null,
    rating: null,
    badges: [],
    createdAt: new Date().toISOString(),
    ...overrides,
  }
}

function seedDemoBookings() {
  const today = todayISO()
  const yesterday = addDays(today, -1)

  return [
    baseBooking({
      id: (Date.now() - 5000).toString(),
      clientName: 'Marcus Webb',
      phone: '(555) 010-1234',
      barberId: barbers[0].id,
      barberName: barbers[0].name,
      serviceId: services[0].id,
      serviceName: services[0].title,
      servicePrice: services[0].price,
      serviceDuration: services[0].duration,
      date: today,
      time: '10:00',
      status: 'Confirmed',
    }),
    baseBooking({
      id: (Date.now() - 4000).toString(),
      clientName: 'Jordan Asante',
      phone: '(555) 010-2345',
      barberId: barbers[1].id,
      barberName: barbers[1].name,
      serviceId: services[1].id,
      serviceName: services[1].title,
      servicePrice: services[1].price,
      serviceDuration: services[1].duration,
      date: today,
      time: '09:00',
      status: 'In Chair',
      notes: 'Regular client, prefers scissor-over-comb.',
    }),
    baseBooking({
      id: (Date.now() - 3000).toString(),
      clientName: 'Deshawn Price',
      phone: '(555) 010-3456',
      barberId: barbers[0].id,
      barberName: barbers[0].name,
      serviceId: services[1].id,
      serviceName: services[1].title,
      servicePrice: 35,
      serviceDuration: services[1].duration,
      date: today,
      time: '08:30',
      status: 'Completed',
    }),
    baseBooking({
      id: (Date.now() - 2000).toString(),
      clientName: 'Andre Coleman',
      phone: '(555) 010-4567',
      barberId: barbers[2].id,
      barberName: barbers[2].name,
      serviceId: services[0].id,
      serviceName: services[0].title,
      servicePrice: 45,
      serviceDuration: services[0].duration,
      date: yesterday,
      time: '14:00',
      status: 'Completed',
      rating: 5,
      badges: ['Great Fade', 'Punctual'],
      tip: '15%',
      tipAmount: 6.75,
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    }),
    baseBooking({
      id: (Date.now() - 1000).toString(),
      clientName: 'Malik Johnson',
      phone: '(555) 010-5678',
      barberId: barbers[3].id,
      barberName: barbers[3].name,
      serviceId: services[2].id,
      serviceName: services[2].title,
      servicePrice: services[2].price,
      serviceDuration: services[2].duration,
      date: today,
      time: '11:00',
      status: 'Cancelled',
    }),
  ]
}

export function initStorage() {
  if (!localStorage.getItem(KEYS.barbers)) {
    localStorage.setItem(KEYS.barbers, JSON.stringify(barbers))
  }
  if (!localStorage.getItem(KEYS.services)) {
    localStorage.setItem(KEYS.services, JSON.stringify(services))
  }
  if (!localStorage.getItem(KEYS.styles)) {
    localStorage.setItem(KEYS.styles, JSON.stringify(styles))
  }
  if (!localStorage.getItem(KEYS.bookings)) {
    localStorage.setItem(KEYS.bookings, JSON.stringify(seedDemoBookings()))
  }
}

function read(key) {
  const raw = localStorage.getItem(key)
  return raw ? JSON.parse(raw) : []
}

export function getBarbers() {
  return read(KEYS.barbers)
}

export function getServices() {
  return read(KEYS.services)
}

export function getStyles() {
  return read(KEYS.styles)
}

export function getBookings() {
  return read(KEYS.bookings)
}

export function saveBooking(booking) {
  const current = getBookings()
  const newBooking = {
    id: `bk_${Date.now()}`,
    status: 'upcoming',
    ...booking,
  }
  const updated = [...current, newBooking]
  localStorage.setItem(KEYS.bookings, JSON.stringify(updated))
  return newBooking
}

export function updateBooking(id, updates) {
  const current = getBookings()
  const updated = current.map((b) => (b.id === id ? { ...b, ...updates } : b))
  localStorage.setItem(KEYS.bookings, JSON.stringify(updated))
  return updated.find((b) => b.id === id)
}

export function getUsual() {
  const raw = localStorage.getItem(KEYS.usual)
  return raw ? JSON.parse(raw) : null
}

export function saveUsual(barberId, serviceId) {
  const usual = { barberId, serviceId }
  localStorage.setItem(KEYS.usual, JSON.stringify(usual))
  return usual
}
