"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotion.matches) {
      videoRef.current?.pause();
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
        element.dataset.visible = "true";
      });
      return;
    }

    let frame = 0;
    const updateHero = () => {
      frame = 0;
      const hero = heroRef.current;
      if (!hero) return;
      const bounds = hero.getBoundingClientRect();
      const distance = Math.max(hero.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(-bounds.top / distance, 0), 1);
      hero.style.setProperty("--hero-progress", progress.toString());
      hero.style.setProperty("--hero-scale", (1 + progress * 0.025).toString());
      hero.style.setProperty("--hero-veil", (0.45 + progress * 1.2).toString());
      hero.style.setProperty("--hero-shift", `${progress * -12}px`);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateHero);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.visible = "true";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.28 },
    );

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
      observer.observe(element);
    });

    updateHero();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      <section ref={heroRef} className="hero" aria-labelledby="hero-title">
        <div className="hero__stage">
          <video
            ref={videoRef}
            className="hero__film"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/or-noir-poster.jpg"
            aria-hidden="true"
          >
            <source src="/or-noir-film.mp4" type="video/mp4" />
          </video>
          <div className="hero__veil" />
          <h1 id="hero-title" className="wordmark">
            OR NOIR
          </h1>
        </div>
      </section>

      <div className="smoke-transition smoke-transition--dark" aria-hidden="true" />

      <section className="chapter scarcity" aria-labelledby="scarcity-title">
        <div className="scarcity__presence" aria-hidden="true" />
        <div className="chapter__inner scarcity__inner" data-reveal>
          <h2 id="scarcity-title" className="scarcity__quantity">
            10,000
          </h2>
          <p className="scarcity__measure">
            beans selected by hand
            <span>each year</span>
          </p>
        </div>
      </section>

      <div className="smoke-transition smoke-transition--dark-to-light" aria-hidden="true" />

      <section className="chapter craft" aria-labelledby="craft-title">
        <div className="craft__heat" aria-hidden="true" />
        <div className="chapter__inner craft__inner" data-reveal>
          <h2 id="craft-title" className="craft__title">
            Torréfaction
          </h2>
          <p className="craft__statement">Italian coffee masters. Champagne experts.</p>
          <p className="supporting">
            A singular blend, composed between two traditions of exacting taste.
          </p>
        </div>
      </section>

      <div className="smoke-transition smoke-transition--light-to-dark" aria-hidden="true" />

      <section className="chapter invitation" aria-labelledby="invitation-title">
        <div className="invitation__glow" aria-hidden="true" />
        <div className="invitation__content" data-reveal>
          <h2 id="invitation-title">
            <span>OR NOIR is not sold.</span>
            <span className="offered">It is offered.</span>
          </h2>

          <div className={`request ${formOpen ? "request--open" : ""}`}>
            {!submitted ? (
              <>
                <button
                  type="button"
                  className="request__trigger"
                  aria-expanded={formOpen}
                  aria-controls="introduction-form"
                  onClick={() => setFormOpen((open) => !open)}
                >
                  Request an introduction
                </button>

                <form
                  id="introduction-form"
                  className="request__form"
                  aria-hidden={!formOpen}
                  onSubmit={handleSubmit}
                >
                  <div className="field">
                    <label htmlFor="name">Name</label>
                    <input id="name" name="name" autoComplete="name" required tabIndex={formOpen ? 0 : -1} />
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      tabIndex={formOpen ? 0 : -1}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="city">City</label>
                    <input id="city" name="city" autoComplete="address-level2" required tabIndex={formOpen ? 0 : -1} />
                  </div>
                  <div className="field field--wide">
                    <label htmlFor="referral">Optional introduction / referral</label>
                    <textarea id="referral" name="referral" rows={2} tabIndex={formOpen ? 0 : -1} />
                  </div>
                  <button className="request__submit" type="submit" tabIndex={formOpen ? 0 : -1}>
                    Request consideration
                  </button>
                </form>
              </>
            ) : (
              <p className="request__received" role="status">
                Your request has been received.
              </p>
            )}
          </div>
        </div>

        <footer className="footer" aria-label="Site footer">
          <span>OR NOIR</span>
          <span>Paris · Milano</span>
          <span>© OR NOIR</span>
          <a href="#privacy">Privacy</a>
        </footer>
      </section>
    </main>
  );
}
