export default function LoadingScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <div
        className="w-12 h-12 rounded-full animate-spin"
        style={{
          border: '4px solid rgba(255, 92, 200, 0.25)',
          borderTopColor: 'var(--mystic)',
          boxShadow: '0 0 24px var(--mystic-glow)',
        }}
      />
      <p className="text-gray-200 text-sm tracking-wider">Fetching draw history…</p>
    </div>
  )
}
