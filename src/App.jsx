import { useState } from 'react'
import './App.css'

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const assetBase = import.meta.env.BASE_URL
  const driverImage = `${assetBase}main.jpeg`
  const driverLogo = `${assetBase}logo.png`
  const aboutImage = `${assetBase}about_me.jpeg`
  const contactImage = `${assetBase}contact.jpeg`
  const propertyProsLogo = `${assetBase}the_property_pros.jpeg`
  const aloraTelewellLogo = `${assetBase}alora_telewell.jpeg`

  const closeSidebar = () => setIsSidebarOpen(false)

  return (
    <div className="page-shell">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <header className="top-nav">
        <div className="brand">
          <div className="logo-shell">
            <img className="logo-mark" src={driverLogo} alt="Sebastian Rodriguez logo" />
          </div>
          <div className="brand-copy">
            <p className="name">SEBASTIAN RODRIGUEZ</p>
          </div>
        </div>

        <nav className="menu">
          <a href="#about">About</a>
          <a href="#partners">Partners</a>
          <a href="#calendar">Calendar</a>
          <a className="contact-btn" href="#contact">Contact</a>
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={isSidebarOpen}
          aria-controls="mobile-sidebar"
          onClick={() => setIsSidebarOpen(true)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div
        className={`sidebar-overlay${isSidebarOpen ? ' open' : ''}`}
        onClick={closeSidebar}
        aria-hidden={!isSidebarOpen}
      />

      <aside
        id="mobile-sidebar"
        className={`mobile-sidebar${isSidebarOpen ? ' open' : ''}`}
        aria-hidden={!isSidebarOpen}
      >
        <button className="sidebar-close" type="button" onClick={closeSidebar}>
          Close
        </button>

        <nav className="mobile-nav">
          <a href="#about" onClick={closeSidebar}>About</a>
          <a href="#partners" onClick={closeSidebar}>Partners</a>
          <a href="#calendar" onClick={closeSidebar}>Calendar</a>
          <a className="contact-btn mobile-contact" href="#contact" onClick={closeSidebar}>
            Contact
          </a>
        </nav>
      </aside>

      <main className="hero-card">
        <section className="hero-image-panel">
          <img src={driverImage} alt="Karting driver racing on track" />
          <div className="image-fade" />
        </section>

        <section className="hero-content-panel">
          <h1>
            SEBASTIAN
            <span>RODRIGUEZ</span>
          </h1>
          <p className="subtitle">Racing driver from USA</p>
          <a className="learn-btn" href="#about">
            Learn More
          </a>
        </section>

        <aside className="slider-dots" aria-label="Hero slides indicator">
          <span className="dot active" />
          <span className="dot" />
          <span className="dot" />
        </aside>
      </main>

      <section id="about" className="about-section">
        <div className="about-copy">
          <p className="kicker">About Me</p>
          <h2>How the Journey Started</h2>

          <p>
            My name is Sebastian Rodriguez, and the first time I fell in love with motorsports
            was at a NASCAR race in 2023. From that day forward, I knew racing was what I wanted
            to pursue.
          </p>

          <p>
            In January 2024, I started professional karting. I began in a rental league and had
            strong results for my first season, including multiple top-10 and top-5 finishes in a
            highly competitive field.
          </p>

          <p>
            In July 2025, I bought my own kart and started racing T4 in Florida. Since then, I
            have competed in club racing and continued building consistency, speed, and confidence
            every time I get on track.
          </p>

          <p>
            Two years ago, this journey began. This is only the beginning.
          </p>
        </div>

        <aside className="about-card" aria-label="Sebastian Rodriguez career highlights">
          <img className="about-photo" src={aboutImage} alt="Sebastian Rodriguez preparing for a karting session" />
          <div className="about-card-body">
            <h3>Sebastian Rodriguez</h3>
            <p className="about-card-meta">USA · Karting Driver</p>

            <div className="about-stats">
              <div>
                <strong>2024</strong>
                <span>Started Karting</span>
              </div>
              <div>
                <strong>2025</strong>
                <span>Own Kart Purchased</span>
              </div>
              <div>
                <strong>T4</strong>
                <span>Class in Florida</span>
              </div>
              <div>
                <strong>2 yrs</strong>
                <span>In Motorsport</span>
              </div>
            </div>
          </div>
        </aside>
      </section>

      <section id="partners" className="sponsors-section" aria-label="Sponsors">
        <div className="sponsors-head">
          <p className="kicker">Sponsors</p>
          <h2>Backed by Strong Businesses</h2>
        </div>

        <div className="sponsors-grid">
          <article className="sponsor-card">
            <img src={propertyProsLogo} alt="The Property Pro's logo" />
            <h3>The Property Pro's</h3>
            <p>The Property Pro&apos;s is a real estate group that sells houses.</p>
          </article>

          <article className="sponsor-card">
            <img src={aloraTelewellLogo} alt="Alora Telewell logo" />
            <h3>Alora Telewell</h3>
            <p>Alora Telewell is a medical business.</p>
          </article>
        </div>
      </section>

      <section id="contact" className="contact-section" aria-label="Contact">
        <div className="contact-copy">
          <p className="kicker">Contact</p>
          <h2>Let&apos;s Work Together</h2>
          <p>
            For partnerships, sponsorship opportunities, or race inquiries, reach out directly by
            email.
          </p>
          <a className="contact-email" href="mailto:sebastian.rodriguez.race@gmail.com">
            sebastian.rodriguez.race@gmail.com
          </a>
        </div>

        <div className="contact-image-wrap">
          <img src={contactImage} alt="Sebastian Rodriguez standing in racing gear" />
        </div>
      </section>
    </div>
  )
}

export default App
