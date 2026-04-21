import React from 'react'

const ContinuewithGoogle = () => {
  return (
    <a
      href="/api/auth/google"
      aria-label="Continue with Google"
      className="mt-4 inline-flex h-11 w-full items-center justify-center gap-3 rounded-md border border-[#dadce0] bg-white px-4 text-[14px] font-medium text-[#3c4043] shadow-[0_1px_2px_rgba(60,64,67,0.15)] transition hover:bg-[#f8f9fa] hover:shadow-[0_1px_3px_rgba(60,64,67,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] focus-visible:ring-offset-2"
      style={{ fontFamily: 'Roboto, Arial, sans-serif' }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 18 18"
        className="h-4.5 w-4.5"
        aria-hidden="true"
      >
        <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.56 2.7-3.86 2.7-6.62Z" />
        <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.82.86-3.06.86-2.36 0-4.36-1.6-5.08-3.74H.92v2.34A9 9 0 0 0 9 18Z" />
        <path fill="#FBBC05" d="M3.92 10.68A5.4 5.4 0 0 1 3.64 9c0-.58.1-1.14.28-1.68V4.98H.92A9 9 0 0 0 0 9c0 1.45.35 2.82.92 4.02l3-2.34Z" />
        <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.42 1.32l2.56-2.56C13.46.9 11.42 0 9 0A9 9 0 0 0 .92 4.98l3 2.34C4.64 5.18 6.64 3.58 9 3.58Z" />
      </svg>
      <span>Continue with Google</span>
    </a>

  )
}

export default ContinuewithGoogle
