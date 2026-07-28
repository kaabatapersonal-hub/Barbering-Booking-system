import { useMemo, useState } from 'react'
import { getBarbers, getServices, getBookings, saveBooking, saveUsual, getUsual } from '../data/storage'
import { findFirstAvailable, todayISO, formatLongDate, formatTime12h } from '../utils/slots'
import StepIndicator from '../components/booking/StepIndicator'
import ServiceStep from '../components/booking/ServiceStep'
import BarberStep from '../components/booking/BarberStep'
import TimeStep from '../components/booking/TimeStep'
import DetailsStep from '../components/booking/DetailsStep'
import SuccessScreen from '../components/booking/SuccessScreen'

export default function Book() {
  const barbers = useMemo(() => getBarbers(), [])
  const services = useMemo(() => getServices(), [])
  const bookings = useMemo(() => getBookings(), [])

  const usual = useMemo(() => {
    const raw = getUsual()
    if (!raw) return null
    const service = services.find((s) => s.id === raw.serviceId)
    const barber = barbers.find((b) => b.id === raw.barberId)
    if (!service || !barber) return null
    return { serviceId: raw.serviceId, barberId: raw.barberId, serviceName: service.title, barberName: barber.name }
  }, [services, barbers])

  const [currentStep, setCurrentStep] = useState(1)
  const [selectedService, setSelectedService] = useState(null)
  const [selectedBarberId, setSelectedBarberId] = useState(null)
  const [assignedBarberId, setAssignedBarberId] = useState(null)
  const [selectedDate, setSelectedDate] = useState(todayISO())
  const [selectedTime, setSelectedTime] = useState(null)
  const [clientName, setClientName] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [referencePhotoName, setReferencePhotoName] = useState(null)
  const [referencePhotoPreview, setReferencePhotoPreview] = useState(null)
  const [confirmedBooking, setConfirmedBooking] = useState(null)

  const isFirstAvailable = selectedBarberId === 'first-available'
  const resolvedBarberId = isFirstAvailable ? assignedBarberId : selectedBarberId
  const resolvedBarber = barbers.find((b) => b.id === resolvedBarberId) ?? null

  function handleSelectBarber(barberId) {
    setSelectedBarberId(barberId)
    setAssignedBarberId(null)
    setSelectedTime(null)
  }

  function handleSelectDate(date) {
    setSelectedDate(date)
    setSelectedTime(null)
  }

  function handleUseUsual() {
    if (!usual) return
    const service = services.find((s) => s.id === usual.serviceId)
    if (!service) return
    setSelectedService(service)
    setSelectedBarberId(usual.barberId)
    setAssignedBarberId(null)
    setSelectedTime(null)
    setCurrentStep(3)
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setReferencePhotoName(file.name)
    const reader = new FileReader()
    reader.onload = () => setReferencePhotoPreview(reader.result)
    reader.readAsDataURL(file)
  }

  const canGoNext =
    currentStep === 1
      ? !!selectedService
      : currentStep === 2
        ? !!selectedBarberId
        : currentStep === 3
          ? !!selectedDate && !!selectedTime
          : true

  function handleNext() {
    if (!canGoNext) return

    if (currentStep === 2 && isFirstAvailable) {
      const result = findFirstAvailable(barbers, bookings, selectedService.duration)
      if (result) {
        setAssignedBarberId(result.barberId)
        setSelectedDate(result.date)
        setSelectedTime(result.time)
      } else {
        setAssignedBarberId(null)
        setSelectedDate(null)
        setSelectedTime(null)
      }
    }

    setCurrentStep((s) => Math.min(4, s + 1))
  }

  function handleBack() {
    setCurrentStep((s) => Math.max(1, s - 1))
  }

  const canConfirm = clientName.trim().length > 0 && phone.trim().length > 0

  function handleConfirm() {
    if (!canConfirm || !selectedService || !resolvedBarber || !selectedDate || !selectedTime) return

    const booking = {
      id: Date.now().toString(),
      clientName: clientName.trim(),
      phone: phone.trim(),
      barberId: resolvedBarber.id,
      barberName: resolvedBarber.name,
      serviceId: selectedService.id,
      serviceName: selectedService.title,
      servicePrice: selectedService.price,
      serviceDuration: selectedService.duration,
      date: selectedDate,
      time: selectedTime,
      status: 'Confirmed',
      notes: notes.trim(),
      referencePhoto: referencePhotoName,
      tip: null,
      rating: null,
      createdAt: new Date().toISOString(),
    }

    saveBooking(booking)
    saveUsual(resolvedBarber.id, selectedService.id)
    setConfirmedBooking(booking)
  }

  if (confirmedBooking) {
    return (
      <SuccessScreen
        booking={{
          serviceName: confirmedBooking.serviceName,
          barberName: confirmedBooking.barberName,
          dateTimeLabel: `${formatLongDate(confirmedBooking.date)} · ${formatTime12h(confirmedBooking.time)}`,
        }}
      />
    )
  }

  const serviceLabel = selectedService
    ? `${selectedService.title} — $${selectedService.price} · ${selectedService.duration} mins`
    : '—'
  const barberLabel = resolvedBarber
    ? isFirstAvailable
      ? `First Available → ${resolvedBarber.name}`
      : resolvedBarber.name
    : '—'
  const dateTimeLabel =
    selectedDate && selectedTime ? `${formatLongDate(selectedDate)} · ${formatTime12h(selectedTime)}` : '—'

  return (
    <div className="pb-6 md:max-w-2xl md:mx-auto page-enter">
      <StepIndicator currentStep={currentStep} />

      <div className="mt-4">
        {currentStep === 1 && (
          <ServiceStep
            services={services}
            selectedService={selectedService}
            onSelectService={setSelectedService}
            usual={usual}
            onUseUsual={handleUseUsual}
          />
        )}
        {currentStep === 2 && (
          <BarberStep
            barbers={barbers}
            selectedBarberId={selectedBarberId}
            onSelectBarber={handleSelectBarber}
          />
        )}
        {currentStep === 3 && (
          <TimeStep
            isFirstAvailable={isFirstAvailable}
            assignedBarberName={resolvedBarber?.name ?? '—'}
            barbers={barbers}
            bookings={bookings}
            selectedBarberId={selectedBarberId}
            serviceDuration={selectedService?.duration ?? 30}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onSelectDate={handleSelectDate}
            onSelectTime={setSelectedTime}
          />
        )}
        {currentStep === 4 && (
          <DetailsStep
            clientName={clientName}
            phone={phone}
            notes={notes}
            onChangeName={setClientName}
            onChangePhone={setPhone}
            onChangeNotes={setNotes}
            referencePhotoName={referencePhotoName}
            referencePhotoPreview={referencePhotoPreview}
            onFileChange={handleFileChange}
            serviceLabel={serviceLabel}
            barberLabel={barberLabel}
            dateTimeLabel={dateTimeLabel}
          />
        )}
      </div>

      <div className="px-5 md:px-8 mt-8 flex gap-3">
        {currentStep > 1 && (
          <button
            onClick={handleBack}
            className="flex-none px-6 py-3.5 rounded-btn border border-border text-ink font-heading font-semibold text-sm hover:border-gold/50 transition-colors active:scale-95 transition-transform"
          >
            Back
          </button>
        )}
        {currentStep < 4 ? (
          <button
            onClick={handleNext}
            disabled={!canGoNext}
            className="flex-1 py-3.5 rounded-btn bg-gold hover:bg-amber disabled:opacity-40 disabled:cursor-not-allowed text-bg font-heading font-bold text-sm uppercase tracking-wide transition-colors active:scale-95 transition-transform"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleConfirm}
            disabled={!canConfirm}
            className="flex-1 py-3.5 rounded-btn bg-gold hover:bg-amber disabled:opacity-40 disabled:cursor-not-allowed text-bg font-heading font-bold text-sm uppercase tracking-wide transition-colors active:scale-95 transition-transform"
          >
            Confirm Booking
          </button>
        )}
      </div>
    </div>
  )
}
