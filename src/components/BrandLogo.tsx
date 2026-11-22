interface BrandLogoProps {
  compact?: boolean
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <div className="flex items-center gap-2.5" data-testid="brand-logo">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 shadow-sm shadow-blue-600/25">
        <svg
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="h-5 w-5 text-white"
        >
          <path
            d="M4 15h4.5l3.2-7.5 4.4 13L19.5 14H24"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div>
        <div className="flex items-center gap-1.5">
          <span className="text-base font-bold tracking-tight text-slate-900">
            PulseBoard
          </span>
          {!compact && (
            <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-700 ring-1 ring-inset ring-blue-600/20">
              Enterprise
            </span>
          )}
        </div>
        {!compact && (
          <p className="text-xs font-medium text-slate-500">
            Acme Cloud · Platform Engineering
          </p>
        )}
      </div>
    </div>
  )
}
