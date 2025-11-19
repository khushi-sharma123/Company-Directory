import React, { useMemo, useState, useEffect } from "react";
import data from "./companies.json";
import logoImg from "./images.jpeg";
import "./index.css";

function App() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 6;

  // Enhanced smooth scrolling for anchor links with easing
  useEffect(() => {
    const smoothScrollTo = (targetElement, offset) => {
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;
      const startPosition = window.pageYOffset;
      const distance = targetPosition - startPosition;
      const duration = Math.min(Math.abs(distance) * 0.5, 1000); // Max 1 second
      let start = null;

      const easeInOutCubic = (t) => {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      };

      const animation = (currentTime) => {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const progress = Math.min(timeElapsed / duration, 1);
        const ease = easeInOutCubic(progress);

        window.scrollTo(0, startPosition + distance * ease);

        if (progress < 1) {
          requestAnimationFrame(animation);
        }
      };

      requestAnimationFrame(animation);
    };

    const handleClick = (e) => {
      const href = e.target.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          const navbarHeight = 80;
          smoothScrollTo(targetElement, navbarHeight);
        }
      }
    };

    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((link) => {
      link.addEventListener("click", handleClick);
    });

    return () => {
      links.forEach((link) => {
        link.removeEventListener("click", handleClick);
      });
    };
  }, []);

  const highlights = useMemo(
    () => [
      {
        title: "Pulse 360 Launch",
        description: "Cross-platform launch strategy for a fintech disruptor.",
        metric: "12M organic impressions",
      },
      {
        title: "Voices of Tomorrow",
        description: "Documentary mini-series amplifying creator stories.",
        metric: "Top 5 on regional OTT",
      },
      {
        title: "Retail Reboot",
        description: "Omnichannel storytelling for a heritage retail brand.",
        metric: "38% lift in engagement",
      },
    ],
    []
  );

  const filtered = data.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const last = page * perPage;
  const first = last - perPage;
  const records = filtered.slice(first, last);

  const totalPages = Math.ceil(filtered.length / perPage);

  return (
    <>
      <header className="navbar">
        <div className="left">
          <img src={logoImg} className="logo" alt="Frontline Media logo" />
          <h2>Frontline Media</h2>
        </div>

        <ul className="menu">
          <li><a href="#home">Home</a></li>
          <li><a href="#companies">Companies</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#portfolio">Portfolio</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </header>

      <main>
        <section id="home" className="hero">
          <p className="eyebrow">Story-first media collective</p>
          <h1>Frontline builds magnetic narratives for bold companies.</h1>
          <p className="subhead">
            We blend newsroom rigor with studio craft to launch campaigns,
            showcase innovators, and keep audiences scrolling.
          </p>
          <div className="hero-cta">
            <a className="primary-btn" href="#contact">Book a discovery call</a>
            <a className="ghost-btn" href="#portfolio">See recent work</a>
          </div>
        </section>

        <section id="companies" className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Partner index</p>
              <h3>Brands we’re tracking</h3>
            </div>
            <input
              type="text"
              placeholder="🔍 Search companies..."
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Location</th>
                <th>Industry</th>
                <th>Website</th>
              </tr>
            </thead>
            <tbody>
              {records.map((item, i) => (
                <tr key={i}>
                  <td>{item.name}</td>
                  <td>{item.location}</td>
                  <td>{item.industry}</td>
                  <td>
                    <a href={item.website} target="_blank" rel="noreferrer">
                      Visit ↗
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
              ⬅ Prev
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next ➡
            </button>
          </div>
        </section>

        <section id="about" className="section about">
          <div>
            <p className="eyebrow">Who we are</p>
            <h3>Built by journalists, obsessed with audience.</h3>
            <p>
              Frontline Media is a studio of reporters, producers, and creative
              technologists shaping the next wave of branded storytelling. We
              translate complex missions into cinematic content, live
              experiences, and snackable social narratives that actually
              convert.
            </p>
          </div>
          <ul className="about-grid">
            <li>
              <strong>15+</strong>
              <span>markets activated simultaneously</span>
            </li>
            <li>
              <strong>120%</strong>
              <span>average engagement uplift</span>
            </li>
            <li>
              <strong>24/7</strong>
              <span>newsroom-inspired coverage model</span>
            </li>
          </ul>
        </section>

        <section id="portfolio" className="section portfolio">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected work</p>
              <h3>Scroll through our latest drops</h3>
            </div>
          </div>
          <div className="portfolio-grid">
            {highlights.map((item) => (
              <article key={item.title} className="portfolio-card">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <span>{item.metric}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div>
            <p className="eyebrow">Let’s collaborate</p>
            <h3>Ready to put your story on the frontline?</h3>
            <p>
              Drop us a note and we’ll craft a pilot concept within 72 hours.
              Fully distributed team, global production partners, and
              transparent reporting baked in.
            </p>
          </div>
          <div className="contact-card">
            <p><strong>Email:</strong> hello@frontlinemedia.com</p>
            <p><strong>Studios:</strong> NYC · Mumbai · Berlin</p>
            <a className="primary-btn" href="mailto:hello@frontlinemedia.com">
              Start a brief
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;