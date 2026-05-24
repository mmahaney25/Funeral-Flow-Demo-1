export default function LandingPage() {
  return (
    <div className="page-landing">
      <header className="site-header">
        <div className="header-inner">
          <a href="#" className="brand" aria-label="FuneralFlow home">
            <svg
              className="brand-leaf"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M8 34 C 14 24, 22 16, 30 10"
                stroke="#7d8a5a"
                strokeWidth="1.4"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M11 26 C 4 24, 4 14, 12 12 C 18 16, 18 23, 11 26 Z"
                fill="#a3ad84"
              />
              <path
                d="M22 16 C 22 8, 30 4, 34 6 C 35 13, 30 19, 22 16 Z"
                fill="#7d8a5a"
              />
            </svg>
            <span className="brand-name-landing">FuneralFlow</span>
          </a>

          <nav className="landing-nav" aria-label="Primary">
            <a href="#how">How It Works</a>
            <a href="#homes">For Funeral Homes</a>
            <a href="#about">About</a>
            <a href="#login">Login</a>
            <a href="/intake" className="btn-pill">Start Now</a>
          </nav>
        </div>
      </header>

      <main className="hero">
        <section className="hero-copy">
          <h1 className="hero-title">
            Here for you
            <br />
            in life&rsquo;s hardest
            <br />
            moments.
          </h1>
          <p className="hero-sub">
            Doing the hard stuff so you don&rsquo;t have to.
          </p>
          <a href="/intake" className="btn-block">
            Start Now
          </a>
        </section>

        <section className="hero-visual" aria-hidden="false">
          <div
            className="pill-back"
            style={{ backgroundColor: "rgb(240, 242, 232)", opacity: 0.01 }}
          />
          <div className="pill-frame">
            <img
              className="pill-photo"
              src="/portrait.png"
              alt="Portrait of a woman in a sage green blouse standing outdoors at golden hour"
            />
            <div className="pill-blend" aria-hidden="true" />
          </div>
        </section>
      </main>
    </div>
  );
}
