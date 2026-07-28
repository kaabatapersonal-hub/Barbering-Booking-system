function UploadIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 16V4M12 4 7 9M12 4l5 5" />
      <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
    </svg>
  )
}

const inputClass =
  'w-full bg-card border border-border text-ink placeholder:text-muted/60 rounded-btn px-4 py-3 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors'

export default function DetailsStep({
  clientName,
  phone,
  notes,
  onChangeName,
  onChangePhone,
  onChangeNotes,
  referencePhotoName,
  referencePhotoPreview,
  onFileChange,
  serviceLabel,
  barberLabel,
  dateTimeLabel,
}) {
  return (
    <div className="px-5 md:px-8">
      <h2 className="font-heading text-xl font-bold text-ink mb-1">Your details</h2>
      <p className="text-muted text-sm mb-5">Almost there — just a few details for the barber.</p>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-muted mb-1.5">Client Name</label>
          <input
            type="text"
            value={clientName}
            onChange={(e) => onChangeName(e.target.value)}
            placeholder="e.g. Alex Morgan"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-muted mb-1.5">Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => onChangePhone(e.target.value)}
            placeholder="e.g. (555) 123-4567"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-muted mb-1.5">
            Notes for barber <span className="text-muted/60">(optional)</span>
          </label>
          <textarea
            value={notes}
            onChange={(e) => onChangeNotes(e.target.value)}
            placeholder="e.g. low fade, keep length on top"
            rows={3}
            className={`${inputClass} resize-none`}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-muted mb-1.5">
            Reference photo <span className="text-muted/60">(optional)</span>
          </label>
          <label className="flex flex-col items-center justify-center gap-2 border border-dashed border-border hover:border-gold/50 rounded-card py-6 cursor-pointer transition-colors text-muted">
            <input type="file" accept="image/*" className="hidden" onChange={onFileChange} />
            {referencePhotoPreview ? (
              <div className="flex items-center gap-3">
                <img
                  src={referencePhotoPreview}
                  alt="Reference preview"
                  className="w-12 h-12 rounded-btn object-cover border border-border"
                />
                <span className="text-sm text-ink">{referencePhotoName}</span>
              </div>
            ) : (
              <>
                <UploadIcon />
                <span className="text-sm">Drop a style photo (optional)</span>
              </>
            )}
          </label>
        </div>
      </div>

      <div className="mt-6 rounded-card border border-border bg-card p-4 space-y-2">
        <h3 className="font-heading text-sm font-semibold text-ink mb-1">Summary</h3>
        <div className="flex justify-between text-sm">
          <span className="text-muted">Service</span>
          <span className="text-ink font-medium text-right">{serviceLabel}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted">Barber</span>
          <span className="text-ink font-medium text-right">{barberLabel}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted">Date &amp; Time</span>
          <span className="text-ink font-medium text-right">{dateTimeLabel}</span>
        </div>
      </div>
    </div>
  )
}
