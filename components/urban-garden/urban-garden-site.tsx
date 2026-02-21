"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { type FormEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  copy,
  eventPanels,
  experiences,
  galleryItems,
  menuCategories,
  navItems,
  type Locale,
} from "./content";

const revealUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={revealUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

type SwipeRailProps = {
  children: React.ReactNode;
  className?: string;
  trackClassName?: string;
};

function SwipeRail({ children, className, trackClassName }: SwipeRailProps) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startScrollLeft: 0,
  });

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    const rail = railRef.current;
    if (!rail) {
      return;
    }

    dragState.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: rail.scrollLeft,
    };

    rail.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    const drag = dragState.current;

    if (!rail || !drag.active) {
      return;
    }

    const deltaX = event.clientX - drag.startX;
    rail.scrollLeft = drag.startScrollLeft - deltaX;

    if (event.pointerType === "mouse") {
      event.preventDefault();
    }
  };

  const onPointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    const drag = dragState.current;

    if (
      rail &&
      drag.pointerId === event.pointerId &&
      rail.hasPointerCapture(event.pointerId)
    ) {
      rail.releasePointerCapture(event.pointerId);
    }

    dragState.current.active = false;
  };

  return (
    <div
      ref={railRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      className={className}
    >
      <div className={trackClassName}>{children}</div>
    </div>
  );
}

export default function UrbanGardenSite() {
  const [locale, setLocale] = useState<Locale>("ro");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const t = copy[locale];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 26);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const nav = useMemo(
    () => navItems.map((item) => ({ ...item, activeLabel: item.label[locale] })),
    [locale]
  );

  const handleReservation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <div className="relative overflow-x-clip bg-sand-50 text-charcoal-900">
      <div className="pointer-events-none fixed inset-0 -z-20 bg-[linear-gradient(180deg,rgba(248,244,236,0.92)_0%,rgba(245,239,229,0.92)_100%)]" />
      <div className="texture-overlay pointer-events-none fixed inset-0 -z-10 opacity-55" />

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
          scrolled
            ? "border-sage-300/80 bg-[linear-gradient(90deg,rgba(237,246,236,0.94)_0%,rgba(244,236,220,0.94)_100%)] shadow-garden-soft backdrop-blur-2xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="container-shell flex h-20 items-center justify-between">
          <a href="#home" className="group flex items-center gap-3">
            <span className="grid size-10 place-items-center overflow-hidden rounded-xl border border-sage-300/70 bg-sage-100/80 shadow-garden-soft sm:size-11">
              <Image
                src="/media/logo.jpg"
                alt="Cocteleria Urban Garden logo"
                width={44}
                height={44}
                className="h-full w-full object-cover"
                sizes="44px"
              />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-[1.06rem] font-semibold tracking-[0.03em] text-charcoal-900 sm:text-[1.2rem]">
                Urban Garden
              </span>
              <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-charcoal-600 sm:text-[0.64rem]">
                Cocteleria Rooftop
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="menu-link text-sm font-medium uppercase tracking-[0.16em] text-charcoal-700"
              >
                {item.activeLabel}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex items-center rounded-full border border-sage-300/70 bg-sand-50/85 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] sm:px-3 sm:text-xs sm:tracking-[0.15em]">
              <button
                type="button"
                onClick={() => setLocale("ro")}
                className={`transition ${
                  locale === "ro" ? "text-charcoal-900" : "text-charcoal-500"
                }`}
              >
                RO
              </button>
              <span className="mx-2 text-charcoal-400">|</span>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`transition ${
                  locale === "en" ? "text-charcoal-900" : "text-charcoal-500"
                }`}
              >
                EN
              </button>
            </div>
            <a href="#reservation" className="button-primary hidden lg:inline-flex">
              {t.reserveButton}
            </a>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex size-10 items-center justify-center rounded-xl border border-sage-300/70 bg-sand-50/85 text-charcoal-800 shadow-garden-soft lg:hidden"
            >
              <span className="flex flex-col gap-1.5">
                <span className="h-[1.5px] w-5 bg-current" />
                <span className="h-[1.5px] w-5 bg-current" />
                <span className="h-[1.5px] w-5 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen ? (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.button
              type="button"
              className="absolute inset-0 bg-charcoal-900/45 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu overlay"
            />

            <motion.aside
              className="absolute right-0 top-0 flex h-full w-[84vw] max-w-[360px] flex-col border-l border-sage-300/80 bg-[linear-gradient(165deg,rgba(233,244,232,0.96)_0%,rgba(246,239,226,0.95)_100%)] p-6 shadow-garden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-8 flex items-center justify-between">
                <p className="font-display text-2xl text-charcoal-900">Menu</p>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-sage-300/70 text-charcoal-700"
                  aria-label="Close menu"
                >
                  X
                </button>
              </div>

              <nav className="space-y-5">
                {nav.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block font-display text-2xl text-charcoal-800"
                  >
                    {item.activeLabel}
                  </a>
                ))}
              </nav>

              <a
                href="#reservation"
                onClick={() => setMobileMenuOpen(false)}
                className="button-primary mt-6 w-full"
              >
                {t.reserveButton}
              </a>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>

      <main>
        <section
          ref={heroRef}
          id="home"
          className="relative isolate flex min-h-[100svh] items-end overflow-hidden pt-24"
        >
          <motion.div
            className="absolute inset-0 -z-20"
            style={{ y: heroY, scale: heroScale }}
          >
            <video
              className="absolute inset-0 h-full w-full object-cover md:hidden"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source src="/media/hero-video.mp4" type="video/mp4" />
            </video>
            <Image
              src="/media/hero-image.jpg"
              alt="Cocteleria Urban Garden rooftop hero view"
              fill
              priority
              className="hidden object-cover object-center md:block"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(170deg,rgba(29,41,35,0.8)_12%,rgba(41,55,47,0.48)_42%,rgba(236,199,147,0.46)_95%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_12%,rgba(255,214,158,0.34),transparent_40%)]" />
          </motion.div>

          <div className="container-shell relative z-10 pb-8 pt-10 sm:pb-14">
            <motion.h1
              className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.04] text-sand-50 sm:text-6xl lg:mt-6 lg:text-7xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              {t.hero.title}
            </motion.h1>

            <motion.div
              className="mt-8 flex flex-wrap items-center gap-4 lg:mt-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.28 }}
            >
              <a href="#reservation" className="button-primary glow-hover">
                {t.hero.primaryCta}
              </a>
              <a href="#events" className="button-secondary glow-hover">
                {t.hero.secondaryCta}
              </a>
            </motion.div>
          </div>
        </section>

        <section id="concept" className="section-shell">
          <div className="container-shell grid gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal className="max-w-xl">
              <h2 className="section-title">{t.concept.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-charcoal-600 sm:text-lg">
                {t.concept.seoLine}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="garden-panel relative overflow-hidden rounded-[2.1rem] border border-sage-300/70 p-4 shadow-garden">
                <div className="relative h-[420px] overflow-hidden rounded-[1.6rem]">
                  <Image
                    src="/media/concept-image.jpg"
                    alt="Terasă panoramică Cluj-Napoca cu decor urban garden"
                    fill
                    className="object-cover transition duration-700"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(22,26,24,0.72)_100%)]" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <p className="text-xs uppercase tracking-[0.2em] text-sand-100/90">
                      Rooftop bar Cluj-Napoca
                    </p>
                    <p className="mt-2 text-xl font-medium text-sand-50">
                      Urban garden skyline composition
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <div className="container-shell">
          <div className="divider-line" />
        </div>

        <section id="experiences" className="section-shell">
          <div className="container-shell">
            <Reveal>
              <h2 className="section-title">{t.experiences.title}</h2>
              {t.experiences.subtitle ? (
                <p className="section-subtitle">{t.experiences.subtitle}</p>
              ) : null}
            </Reveal>

            <SwipeRail
              className="mt-10 overflow-x-auto pb-2 no-scrollbar touch-pan-x select-none cursor-grab active:cursor-grabbing"
              trackClassName="flex w-max gap-4 sm:gap-5 lg:gap-6 snap-x snap-mandatory"
            >
              {experiences.map((item, index) => (
                <motion.article
                  key={item.title.ro}
                  className="garden-panel group relative isolate min-h-[460px] w-[86vw] shrink-0 snap-start overflow-hidden rounded-[2rem] border border-sage-300/70 shadow-garden sm:w-[72vw] lg:w-[48vw]"
                  variants={revealUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.03 }}
                >
                  {item.mediaType === "video" ? (
                    <video
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    >
                      <source src={item.image} type="video/mp4" />
                    </video>
                  ) : (
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="pointer-events-none object-cover transition duration-700 group-hover:scale-[1.05]"
                      draggable={false}
                      sizes="(max-width: 640px) 86vw, (max-width: 1024px) 72vw, 48vw"
                    />
                  )}
                  <div className="absolute inset-0 bg-[linear-gradient(170deg,rgba(27,34,30,0.76)_10%,rgba(27,34,30,0.32)_50%,rgba(27,34,30,0.7)_100%)]" />
                  <div className="garden-tint" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <h3 className="font-display text-3xl text-sand-50 sm:text-4xl lg:text-5xl">
                      {item.title[locale]}
                    </h3>
                  </div>
                </motion.article>
              ))}
            </SwipeRail>
          </div>
        </section>

        <section id="gallery" className="section-shell">
          <div className="container-shell">
            <Reveal>
              <h2 className="section-title">{t.gallery.title}</h2>
              {t.gallery.subtitle ? (
                <p className="section-subtitle">{t.gallery.subtitle}</p>
              ) : null}
            </Reveal>

            <div className="gallery-editorial-grid mt-11">
              {galleryItems.map((item, index) => (
                <motion.figure
                  key={item.title.ro}
                  className={`gallery-editorial-card group ${
                    index % 2 === 1 ? "sm:translate-y-6" : ""
                  } ${index % 3 === 2 ? "lg:translate-y-10" : index % 3 === 1 ? "lg:translate-y-4" : ""}`}
                  initial={{ opacity: 0, y: 22, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.62, delay: index * 0.04 }}
                >
                  {item.mediaType === "video" ? (
                    <video
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    >
                      <source src={item.image} type="video/mp4" />
                    </video>
                  ) : (
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="pointer-events-none object-cover transition duration-700 group-hover:scale-[1.035]"
                      draggable={false}
                      sizes="(max-width: 640px) 96vw, (max-width: 1024px) 49vw, 34vw"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(26,33,30,0.04)_8%,rgba(26,33,30,0.3)_100%)]" />
                  <div className="gallery-sheen-overlay" />
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <h3 className="font-display text-2xl leading-tight text-sand-50 drop-shadow-[0_4px_14px_rgba(0,0,0,0.38)] sm:text-3xl">
                      {item.title[locale]}
                    </h3>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        <section id="menu" className="section-shell">
          <div className="container-shell grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <h2 className="section-title">{t.menu.title}</h2>
              <p className="section-subtitle">{t.menu.subtitle}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="garden-panel space-y-6 rounded-[1.8rem] border border-sage-300/80 p-7 shadow-garden-soft">
                {menuCategories.map((item) => (
                  <li key={item.label.ro} className="group">
                    <p className="font-display text-2xl text-charcoal-900">
                      {item.label[locale]}
                    </p>
                    <span className="mt-2 block h-px origin-left scale-x-0 bg-gradient-to-r from-sage-500 to-sand-500 transition duration-500 group-hover:scale-x-100" />
                  </li>
                ))}
                <li className="pt-4">
                  <a href="#reservation" className="button-secondary">
                    {t.menu.cta}
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>
        </section>

        <section id="events" className="section-shell">
          <div className="container-shell">
            <Reveal>
              <h2 className="section-title">{t.events.title}</h2>
              <p className="section-subtitle">{t.events.subtitle}</p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {eventPanels.map((event, index) => (
                <motion.article
                  key={`${event.title.ro}-${event.date}`}
                  className="garden-panel group relative isolate overflow-hidden rounded-[2rem] border border-sage-300/75 shadow-garden aspect-[9/16] min-h-[560px]"
                  initial={{ opacity: 0, y: 42 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.68, delay: index * 0.05 }}
                >
                  <Image
                    src={event.image}
                    alt={event.alt}
                    fill
                    className="object-cover blur-[0.6px] transition duration-700 group-hover:scale-[1.04]"
                    sizes="100vw"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(22,28,25,0.86)_8%,rgba(22,28,25,0.38)_52%,rgba(22,28,25,0.82)_100%)]" />
                  <div className="garden-tint" />
                  <div className="relative flex h-full flex-col justify-end gap-6 p-6 sm:p-8">
                    <div>
                      <h3 className="font-display text-3xl text-sand-50 sm:text-4xl">
                        {event.title[locale]}
                      </h3>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="reservation" className="section-shell">
          <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <Reveal>
              <h2 className="section-title">{t.reservation.title}</h2>
              <p className="section-subtitle">{t.reservation.subtitle}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <form
                onSubmit={handleReservation}
                className="garden-panel rounded-[2rem] border border-sage-300/80 p-6 shadow-garden sm:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="form-field">
                    <span>{t.reservation.fields.name}</span>
                    <input required type="text" placeholder={t.reservation.fields.name} />
                  </label>
                  <label className="form-field">
                    <span>{t.reservation.fields.phone}</span>
                    <input required type="tel" placeholder="+40 7xx xxx xxx" />
                  </label>
                  <label className="form-field">
                    <span>{t.reservation.fields.email}</span>
                    <input required type="email" placeholder="name@email.com" />
                  </label>
                  <label className="form-field">
                    <span>{t.reservation.fields.date}</span>
                    <input required type="date" />
                  </label>
                  <label className="form-field sm:col-span-2">
                    <span>{t.reservation.fields.guests}</span>
                    <input required type="number" min={1} max={20} placeholder="4" />
                  </label>
                  <label className="form-field sm:col-span-2">
                    <span>{t.reservation.fields.message}</span>
                    <textarea rows={4} placeholder={t.reservation.fields.message} />
                  </label>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button type="submit" className="button-primary glow-hover">
                    {t.reservation.cta}
                  </button>
                  {sent && (
                    <span className="text-sm font-medium text-sage-700">
                      {t.reservation.success}
                    </span>
                  )}
                </div>
              </form>
            </Reveal>
          </div>
        </section>

        <section id="contact" className="section-shell pb-24">
          <div className="container-shell grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="garden-panel flex min-h-[380px] items-center justify-center rounded-[2rem] border border-sage-300/80 shadow-garden">
                <p className="rounded-full border border-sage-300/75 bg-sand-50/70 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal-700">
                  Google Maps placeholder
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="garden-panel rounded-[2rem] border border-sage-300/80 p-8 shadow-garden-soft">
                <h2 className="section-title">{t.contact.title}</h2>

                <div className="mt-8 space-y-7 text-charcoal-700">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal-500">
                      {t.contact.addressLabel}
                    </p>
                    <p className="mt-1 text-xl">{t.contact.addressValue}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal-500">
                      {t.contact.hoursLabel}
                    </p>
                    <p className="mt-1 whitespace-pre-line text-xl">{t.contact.hoursValue}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal-500">
                      {t.contact.instagramLabel}
                    </p>
                    <a
                      href="https://instagram.com/cocteleria.urbangarden"
                      className="menu-link inline-block text-lg"
                      target="_blank"
                      rel="noreferrer"
                    >
                      @cocteleria.urbangarden
                    </a>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal-500">
                      {t.contact.phoneLabel}
                    </p>
                    <a href="tel:+40774063638" className="menu-link inline-block text-lg">
                      0774063638
                    </a>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal-500">
                      {t.contact.emailLabel}
                    </p>
                    <a
                      href="mailto:hello@cocteleriaurbangarden.ro"
                      className="menu-link inline-block text-lg"
                    >
                      hello@cocteleriaurbangarden.ro
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-sage-300/70 bg-[linear-gradient(90deg,rgba(225,240,225,0.72)_0%,rgba(242,234,219,0.78)_100%)] py-7">
        <div className="container-shell flex flex-wrap items-center justify-between gap-3 text-sm text-charcoal-600">
          <p>{t.footer}</p>
          <a href="#home" className="menu-link text-xs uppercase tracking-[0.2em]">
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}
