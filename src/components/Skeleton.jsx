// A generic skeleton screen for Suspense fallbacks.
// Used during the demo once routes are converted to React.lazy().
export default function Skeleton({ label = 'Loading...' }) {
  return (
    <div className="page">
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-block" />
      <div className="skeleton skeleton-block" />
      <p className="skeleton-label">{label}</p>
    </div>
  )
}
