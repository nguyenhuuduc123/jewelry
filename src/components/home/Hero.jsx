import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { heroSlides } from '../../data/homeData.js'

function Hero() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const goTo = (index) => {
    setActive((index + heroSlides.length) % heroSlides.length)
  }

  return (
    <section className="hero-banner" aria-roledescription="carousel" aria-label="Banner giới thiệu">
      {heroSlides.map((slide, index) => (
        <div
          className={`hero-banner__slide${index === active ? ' is-active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
          key={slide.title}
          aria-hidden={index !== active}
        >
          <div className="container hero-banner__inner">
            <div className="hero-banner__content">
              <p>{slide.eyebrow}</p>
              <h1>{slide.title}</h1>
              <a href={slide.href}>{slide.cta}</a>
            </div>
          </div>
        </div>
      ))}

      <button
        className="hero-banner__arrow hero-banner__arrow--prev"
        type="button"
        aria-label="Ảnh trước"
        onClick={() => goTo(active - 1)}
      >
        <ChevronLeft size={22} />
      </button>
      <button
        className="hero-banner__arrow hero-banner__arrow--next"
        type="button"
        aria-label="Ảnh sau"
        onClick={() => goTo(active + 1)}
      >
        <ChevronRight size={22} />
      </button>

      <div className="hero-banner__dots">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            className={index === active ? 'is-active' : ''}
            aria-label={`Chuyển đến ảnh ${index + 1}`}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero
