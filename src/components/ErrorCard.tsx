interface Props {
  message: string
  onRetry: () => void
}

export default function ErrorCard({ message, onRetry }: Props) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 px-4">
      <div className="panel max-w-md w-full text-center" style={{ borderColor: 'rgba(255, 60, 90, 0.3)' }}>
        <p className="font-semibold mb-2" style={{ color: '#ff5070' }}>Failed to load data</p>
        <p className="text-gray-200 text-sm mb-4">{message}</p>
        <button onClick={onRetry} className="btn-game">
          Retry
        </button>
      </div>
    </div>
  )
}
