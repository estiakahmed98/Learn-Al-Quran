export default function SecurityMaintenance() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#090e19] px-5 py-10 text-white">
      <div className="w-full max-w-2xl text-center">

        <div className="mb-8 flex items-center justify-center gap-2 text-xs tracking-[0.25em] text-slate-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
          SYSTEM MAINTENANCE
        </div>

        {/* Security Shield */}
        <div className="relative mx-auto mb-8 flex h-32 w-32 items-center justify-center">
          <div className="absolute inset-0 animate-pulse rounded-full bg-blue-500/10" />

          <svg
            viewBox="0 0 100 100"
            className="relative h-24 w-24"
            fill="none"
          >
            <path
              d="M50 5L88 21V48C88 70 71 87 50 96C29 87 12 70 12 48V21L50 5Z"
              fill="#142C4E"
              stroke="#60A5FA"
              strokeWidth="2"
            />

            <rect
              x="35"
              y="43"
              width="30"
              height="29"
              rx="5"
              fill="#60A5FA"
            />

            <path
              d="M41 43V34A9 9 0 0 1 59 34V43"
              stroke="#60A5FA"
              strokeWidth="5"
            />

            <circle cx="50" cy="54" r="4" fill="#142C4E" />
            <path d="M50 55V63" stroke="#142C4E" strokeWidth="3" />
          </svg>
        </div>

        <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-xs font-medium text-amber-400">
          Security Maintenance
        </span>

        <h1 className="mb-4 mt-7 text-3xl font-bold tracking-tight md:text-4xl">
          Security Update Required
        </h1>

        <p className="mx-auto max-w-xl text-sm leading-7 text-slate-400 md:text-base">
          This website is temporarily unavailable while a
          security-related framework update is being addressed.
          Normal service will resume after the required
          maintenance is completed.
        </p>

        {/* System Information */}
        <div className="mt-8 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-left text-sm">

          <div className="flex justify-between gap-4">
            <span className="text-slate-400">Framework</span>
            <span className="font-medium">Next.js</span>
          </div>

          <div className="border-t border-slate-800" />

          <div className="flex justify-between gap-4">
            <span className="text-slate-400">System Status</span>
            <span className="text-red-400">
              Temporarily Offline
            </span>
          </div>

          <div className="border-t border-slate-800" />

          <div className="flex justify-between gap-4">
            <span className="text-slate-400">Required Action</span>
            <span className="text-amber-400">
              Framework Update
            </span>
          </div>

        </div>

        {/* Loading Animation */}
        <div className="mt-8 h-1 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full w-1/3 animate-pulse rounded-full bg-blue-400" />
        </div>

        <p className="mt-4 text-xs text-slate-500">
          Awaiting security maintenance...
        </p>

        <div className="mt-8 border-t border-slate-800 pt-6">
          <p className="text-sm text-slate-400">
            Your security and privacy are our priority.
          </p>

          <p className="mt-3 text-xs tracking-wider text-slate-500">
            SECURITY MAINTENANCE · SERVICE UNAVAILABLE
          </p>
        </div>

      </div>
    </main>
  );
}
