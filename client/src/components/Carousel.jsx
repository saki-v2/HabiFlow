import { useEffect, useState } from "react"

// photos fill the whole hero and fade into each other every 5 seconds
export default function Carousel({ images }) {
  const [index, setIndex] = useState(0)
  const next = () => setIndex((index + 1) % images.length)
  const prev = () => setIndex((index - 1 + images.length) % images.length)

  // restarts the timer each time the photo changes, change 5000 to go faster or slower
  useEffect(() => {
    const timer = setTimeout(next, 5000)
    return () => clearTimeout(timer)
  }, [index])

  return (
    <div className="carousel">
      {images.map((src, i) => (
        <img key={src} src={src} alt="" className={i === index ? "photo on" : "photo"} />
      ))}
      <div className="shade" />
      <button className="arrow left" onClick={prev} aria-label="Previous photo">‹</button>
      <button className="arrow right" onClick={next} aria-label="Next photo">›</button>
      <div className="pips">
        {images.map((src, i) => (
          <button key={src} className={i === index ? "pip on" : "pip"} onClick={() => setIndex(i)} aria-label={"Go to photo " + (i + 1)} />
        ))}
      </div>
    </div>
  )
}