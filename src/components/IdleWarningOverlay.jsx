import React from 'react'

export default function IdleWarningOverlay({ open, countdown, onStay, onSignOut }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full mx-4 text-center">
        <div className="text-5xl mb-4">😴</div>
        <h2 className="font-display text-xl font-bold text-gray-800 mb-1">Still there?</h2>
        <p className="text-sm text-gray-500 mb-5">
          You've been inactive for a while.<br />
          You'll be signed out automatically in
        </p>
        <div className="w-20 h-20 rounded-full border-4 border-orange-400 flex items-center justify-center mx-auto mb-5">
          <span className="font-display text-3xl font-bold text-orange-500">{countdown}</span>
        </div>
        <p className="text-xs text-gray-400 mb-5">seconds</p>
        <button
          onClick={onStay}
          className="w-full py-3 rounded-2xl bg-brand-green text-white font-bold text-sm hover:bg-green-600 transition-colors">
          Yes, keep me signed in
        </button>
        <button
          onClick={onSignOut}
          className="mt-2 w-full py-2.5 rounded-2xl text-gray-400 text-sm hover:text-gray-600 transition-colors">
          Sign out now
        </button>
      </div>
    </div>
  )
}
