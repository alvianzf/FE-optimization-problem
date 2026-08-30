import { useState } from 'react'

function isPrime(n) {
  if (n < 2) return false
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false
  }
  return true
}

// PERF ISSUE (FID / INP demo):
// This is a synchronous, CPU-heavy loop that runs entirely on the
// main thread. While it runs, the browser cannot respond to clicks,
// taps, or even repaint the screen.
function countPrimesBelow(limit) {
  let count = 0
  for (let i = 2; i < limit; i++) {
    if (isPrime(i)) count++
  }
  return count
}

const GALLERY_IMAGES = [
  '/images/gallery-1.png',
  '/images/gallery-2.png',
  '/images/gallery-3.png',
  '/images/gallery-4.png',
  '/images/gallery-5.png',
  '/images/gallery-6.png',
]

export default function Home() {
  const [result, setResult] = useState(null)
  const [pings, setPings] = useState(0)

  function handleCalculate() {
    const start = performance.now()
    const primes = countPrimesBelow(2_000_000)
    const duration = performance.now() - start
    setResult({ primes, duration })
  }

  return (
    <div className="page">
      <h1>Home</h1>
      <p className="lede">
        This is the page most visitors land on first. Everything on it should be fast.
      </p>

      {/*
        PERF ISSUE (LCP / CLS demo):
        - No width/height and no aspect-ratio reserved, so the browser
          doesn't know how much space to leave for this image before it
          downloads. Watch the page jump when it finally loads.
        - This is almost certainly the "Largest Contentful Paint" element
          on this page — but nothing here tells the browser that, so it
          isn't prioritized.
      */}
      <img
        className="hero"
        src="/images/hero-1600.png"
        alt="Abstract gradient banner, the largest piece of content on this page"
      />

      <section className="card">
        <h2>Try clicking fast</h2>
        <p>
          Click <strong>"Run heavy calculation"</strong>, then immediately click{' '}
          <strong>"Ping"</strong>. Notice the delay before the ping count updates.
        </p>
        <div className="button-row">
          <button onClick={handleCalculate}>Run heavy calculation</button>
          <button onClick={() => setPings((p) => p + 1)}>Ping ({pings})</button>
        </div>
        {result && (
          <p className="result">
            Found {result.primes.toLocaleString()} primes below 2,000,000 in{' '}
            {result.duration.toFixed(1)}ms — the main thread was blocked the whole time.
          </p>
        )}
      </section>

      <section>
        <h2>Gallery (below the fold)</h2>
        <p className="lede">
          These images are off-screen on first load, but the browser downloads all of them
          immediately anyway — nothing here is marked for lazy loading.
        </p>
        <div className="gallery">
          {GALLERY_IMAGES.map((src) => (
            <img key={src} src={src} alt="Decorative gallery item" />
          ))}
        </div>
      </section>
    </div>
  )
}
