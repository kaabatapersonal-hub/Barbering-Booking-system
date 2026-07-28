const STEPS = ['Service', 'Barber', 'Time', 'Details']

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export default function StepIndicator({ currentStep }) {
  return (
    <div className="flex items-center px-5 md:px-8 pt-6 pb-2">
      {STEPS.map((label, i) => {
        const stepNum = i + 1
        const isComplete = stepNum < currentStep
        const isCurrent = stepNum === currentStep
        return (
          <div key={label} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold transition-colors ${
                  isComplete
                    ? 'bg-gold text-bg'
                    : isCurrent
                      ? 'bg-transparent border-2 border-gold text-gold animate-pulse'
                      : 'bg-transparent border-2 border-border text-muted'
                }`}
              >
                {isComplete ? <CheckIcon /> : stepNum}
              </div>
              <span
                className={`text-[11px] font-medium whitespace-nowrap ${
                  isCurrent ? 'text-gold' : isComplete ? 'text-ink' : 'text-muted'
                }`}
              >
                {label}
              </span>
            </div>
            {stepNum !== STEPS.length && (
              <div
                className={`h-[2px] flex-1 mx-2 mb-4 rounded-full transition-colors ${
                  isComplete ? 'bg-gold' : 'bg-border'
                }`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
