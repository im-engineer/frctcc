import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Flower2,
  Gift,
  Heart,
  MapPin,
  Menu,
  Music2,
  Pause,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

const weddingDate = new Date("2026-11-22T17:30:00+05:30");

const photos = [
  {
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&h=1500&fit=crop&auto=format",
    alt: "A newlywed couple walking outdoors",
    caption: "A quiet kind of magic",
  },
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=900&fit=crop&auto=format",
    alt: "Wedding ceremony beneath flowers",
    caption: "Where forever begins",
  },
  {
    src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1000&h=1400&fit=crop&auto=format",
    alt: "Wedding couple sharing a tender moment",
    caption: "Always, in all ways",
  },
  {
    src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200&h=900&fit=crop&auto=format",
    alt: "Hands with wedding rings and flowers",
    caption: "The smallest promises",
  },
  {
    src: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=1200&h=1500&fit=crop&auto=format",
    alt: "Bride holding a soft floral bouquet",
    caption: "In full bloom",
  },
  {
    src: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=1200&h=900&fit=crop&auto=format",
    alt: "Couple standing by a sunlit landscape",
    caption: "Our favourite adventure",
  },
];

const story = [
  {
    year: "2019",
    title: "The hello that changed everything",
    copy: "A rainy afternoon, one shared umbrella, and a coffee that lasted three hours. Somewhere between stories and laughter, the world felt wonderfully smaller.",
    image: photos[0].src,
    note: "He remembered her coffee order.",
  },
  {
    year: "2022",
    title: "A thousand little adventures",
    copy: "We collected sunsets, missed trains, family recipes, and ordinary Tuesdays—the beautiful, unpolished pieces that slowly became home.",
    image: photos[5].src,
    note: "She always chose the scenic route.",
  },
  {
    year: "2025",
    title: "The easiest yes",
    copy: "Under a sky full of stars, surrounded by jasmine and happy tears, we chose every tomorrow together.",
    image: photos[2].src,
    note: "And then, forever.",
  },
];

const events = [
  {
    name: "Haldi",
    kicker: "Sunshine & marigolds",
    date: "20 November · 10:00 AM",
    venue: "The Mango Courtyard",
    dress: "Sunlit yellows & easy whites",
    copy: "A joyful morning of turmeric, flowers, family, and a little beautiful chaos.",
    palette: "bg-[#f6cd65] text-[#553513]",
    accent: "border-[#a86b11]",
  },
  {
    name: "Mehendi",
    kicker: "Henna in the garden",
    date: "20 November · 5:00 PM",
    venue: "Gulmohar Lawns",
    dress: "Botanical brights",
    copy: "An enchanted garden evening with intricate henna, old songs, and fragrant mogra.",
    palette: "bg-[#b7c99a] text-[#24351f]",
    accent: "border-[#526b43]",
  },
  {
    name: "Sangeet",
    kicker: "A night under the stars",
    date: "21 November · 7:30 PM",
    venue: "The Moonstone Ballroom",
    dress: "Midnight glamour",
    copy: "Music, mischief, and the dance moves our families have been secretly rehearsing.",
    palette: "bg-[#27213d] text-[#fff8ed]",
    accent: "border-[#d8b66a]",
  },
  {
    name: "Wedding",
    kicker: "The sacred promise",
    date: "22 November · 5:30 PM",
    venue: "The Royal Bagh",
    dress: "Indian festive",
    copy: "Join us beneath the phoolon ki chadar as two families and two stories become one.",
    palette: "bg-[#8f3f43] text-[#fff8ed]",
    accent: "border-[#e6c687]",
  },
  {
    name: "Reception",
    kicker: "Dinner & dancing",
    date: "23 November · 7:00 PM",
    venue: "The Glasshouse",
    dress: "Black tie, with a little sparkle",
    copy: "One last glittering evening to toast new beginnings and dance well past midnight.",
    palette: "bg-[#d9c7b8] text-[#34231f]",
    accent: "border-[#8c6657]",
  },
];

function FloralCorner({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 220" fill="none" aria-hidden="true">
      <path d="M13 211C64 155 77 91 72 16M33 183c33-6 55-26 65-60M56 130c-18-13-25-33-21-58M72 91c28-5 48-22 58-47" stroke="currentColor" strokeWidth="2" />
      <path d="M70 57c-23-8-33-25-31-47 23 5 35 21 31 47ZM86 146c17-22 40-28 64-17-14 23-37 30-64 17ZM43 163c-21-1-36 9-46 29 22 5 39-5 46-29Z" fill="currentColor" opacity=".18" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="73" cy="21" r="12" fill="#e8b5a9" stroke="currentColor" />
      <path d="M73 5c4 8 4 14 0 18-6-5-6-11 0-18ZM89 21c-8 4-14 4-18 0 5-6 11-6 18 0ZM73 37c-4-8-4-14 0-18 6 5 6 11 0 18ZM57 21c8-4 14-4 18 0-5 6-11 6-18 0Z" fill="#f8ddd5" />
      <circle cx="73" cy="21" r="3.5" fill="#b68a3b" />
      <circle cx="132" cy="44" r="8" fill="#e8b5a9" opacity=".8" />
      <circle cx="35" cy="73" r="7" fill="#f2c7bd" />
    </svg>
  );
}

function Petals() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
      {Array.from({ length: 11 }).map((_, index) => (
        <span key={index} className={`petal petal-${index + 1}`} />
      ))}
    </div>
  );
}

function OpeningEnvelope({ onComplete }: { onComplete: () => void }) {
  const [opening, setOpening] = useState(false);
  const reduced = useReducedMotion();

  const open = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onComplete, reduced ? 350 : 2500);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#ead6d0]"
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: reduced ? 0.2 : 0.8 }}
    >
      <div className="absolute inset-0 paper-noise opacity-60" />
      <FloralCorner className="absolute -left-8 -top-7 w-52 rotate-12 text-[#7e6b44] md:w-72" />
      <FloralCorner className="absolute -bottom-10 -right-9 w-56 rotate-180 text-[#7e6b44] md:w-80" />
      <div className="relative z-10 flex w-full flex-col items-center px-5 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 font-hand text-2xl text-[#745254] md:text-3xl"
        >
          A little envelope, a lifetime of love...
        </motion.p>
        <button
          type="button"
          onClick={open}
          className={`envelope-scene group relative h-[245px] w-[330px] max-w-[88vw] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7b3f43] focus-visible:ring-offset-8 focus-visible:ring-offset-[#ead6d0] md:h-[310px] md:w-[440px] ${opening ? "is-open" : ""}`}
          aria-label="Open Aanya and Rohan's wedding invitation"
        >
          <span className="invitation-card">
            <span className="font-hand text-lg text-[#9a6d64]">Save the date</span>
            <strong className="mt-2 block font-display text-3xl font-normal text-[#432f2b] md:text-4xl">Aanya & Rohan</strong>
            <span className="mt-3 block text-[10px] uppercase tracking-[.3em] text-[#8e7440]">22 · 11 · 2026</span>
          </span>
          <span className="envelope-back" />
          <span className="envelope-flap" />
          <span className="envelope-front-left" />
          <span className="envelope-front-right" />
          <span className="envelope-front-bottom" />
          <span className="wax-seal">
            <Heart className="h-7 w-7 fill-current" strokeWidth={1.5} />
          </span>
          <span className="envelope-monogram font-display">A · R</span>
        </button>
        <motion.button
          type="button"
          onClick={open}
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-9 text-xs font-semibold uppercase tracking-[.28em] text-[#664b48] transition-colors hover:text-[#9b4f59]"
        >
          {opening ? "Opening your invitation" : "Break the seal"}
        </motion.button>
      </div>
    </motion.div>
  );
}

function Navigation({
  musicOn,
  muted,
  onMusic,
  onMute,
}: {
  musicOn: boolean;
  muted: boolean;
  onMusic: () => void;
  onMute: () => void;
}) {
  const [menu, setMenu] = useState(false);
  const links = ["Story", "Events", "Gallery", "RSVP"];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-3 flex max-w-6xl items-center justify-between border border-white/70 bg-[#fffaf1]/85 px-4 py-2 shadow-[0_8px_40px_rgba(80,52,43,.08)] backdrop-blur-xl md:mt-5 md:px-6">
        <a href="#home" className="font-display text-xl tracking-wide text-[#4b342f]">A <span className="text-[#b69047]">&</span> R</a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-[11px] font-semibold uppercase tracking-[.2em] text-[#695653] transition-colors hover:text-[#a44f5c]">
              {link}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button type="button" onClick={onMusic} className="icon-button" aria-label={musicOn ? "Pause ambient music" : "Play ambient music"}>
            {musicOn ? <Pause className="h-4 w-4" /> : <Music2 className="h-4 w-4" />}
          </button>
          <button type="button" onClick={onMute} disabled={!musicOn} className="icon-button disabled:opacity-35" aria-label={muted ? "Unmute ambient music" : "Mute ambient music"}>
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <button type="button" onClick={() => setMenu(!menu)} className="icon-button md:hidden" aria-label="Toggle menu" aria-expanded={menu}>
            {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menu && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-3 mt-2 flex flex-col border border-[#eadbd0] bg-[#fffaf3] p-4 shadow-xl md:hidden"
          >
            {links.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenu(false)} className="border-b border-[#eadbd0] px-2 py-3 font-display text-xl last:border-0">
                {link}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      className="mx-auto mb-14 max-w-3xl text-center"
    >
      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[.34em] text-[#a1764c]">{eyebrow}</p>
      <h2 className="text-balance font-display text-4xl font-normal leading-[1.05] text-[#49332f] sm:text-5xl md:text-6xl">{title}</h2>
      {copy && <p className="mx-auto mt-5 max-w-xl leading-7 text-[#755f5a]">{copy}</p>}
    </motion.div>
  );
}

function Hero({ guest }: { guest: string }) {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pb-14 pt-28 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#fffdf7_0%,#fbefe8_55%,#ead4cd_100%)]" />
      <div className="absolute inset-0 paper-noise opacity-40" />
      <FloralCorner className="absolute -left-16 top-16 w-64 -rotate-6 text-[#8d7a52] md:left-0 md:w-[360px]" />
      <FloralCorner className="absolute -right-20 bottom-4 w-72 rotate-[172deg] text-[#8d7a52] md:right-0 md:w-[400px]" />
      <motion.div animate={{ rotate: [0, 8, -3, 0], y: [0, -8, 3, 0] }} transition={{ duration: 8, repeat: Infinity }} className="absolute left-[12%] top-[24%] hidden text-[#c1828a] md:block">
        <Sparkles className="h-7 w-7" strokeWidth={1} />
      </motion.div>
      <motion.div animate={{ x: [0, 14, 3, 0], y: [0, -12, -4, 0] }} transition={{ duration: 7, repeat: Infinity }} className="absolute right-[14%] top-[28%]">
        <span className="butterfly" aria-hidden="true"><i /><i /></span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 mx-auto max-w-5xl"
      >
        <p className="mb-5 font-hand text-2xl text-[#a2505e] md:text-3xl">Dear {guest}, this chapter is for you too</p>
        <p className="mb-7 text-[10px] font-semibold uppercase tracking-[.45em] text-[#8a7446] md:text-xs">Together with our families</p>
        <h1 className="font-display text-[4.6rem] font-normal leading-[.78] tracking-[-.055em] text-[#49302d] sm:text-[7rem] md:text-[10rem]">
          Aanya
          <span className="mx-auto my-3 block font-hand text-[2.8rem] font-normal tracking-normal text-[#b28745] sm:text-[4rem] md:absolute md:left-1/2 md:top-[35%] md:-translate-x-1/2 md:rotate-[-8deg]">&</span>
          <span className="block italic">Rohan</span>
        </h1>
        <p className="mx-auto mt-9 max-w-md font-display text-lg italic leading-7 text-[#6f5651] md:mt-14 md:text-xl">
          invite you to celebrate the beginning of their forever
        </p>
        <div className="mx-auto mt-8 flex max-w-lg flex-col items-center justify-center gap-3 border-y border-[#c7aa73]/60 py-5 text-xs uppercase tracking-[.2em] text-[#69534d] sm:flex-row sm:gap-6">
          <span>22 November 2026</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#b89552] sm:block" />
          <span>Udaipur, Rajasthan</span>
        </div>
        <a href="#story" className="mx-auto mt-12 flex w-fit flex-col items-center gap-2 text-[10px] uppercase tracking-[.3em] text-[#8e6f68]">
          Begin our story
          <motion.span animate={{ y: [0, 7, 0] }} transition={{ duration: 1.8, repeat: Infinity }}><ArrowDown className="h-5 w-5" strokeWidth={1.2} /></motion.span>
        </a>
      </motion.div>
    </section>
  );
}

function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-[#fffaf1] px-5 py-24 md:py-36">
      <div className="absolute left-1/2 top-0 h-24 w-px bg-gradient-to-b from-[#b69047]/0 to-[#b69047]/60" />
      <SectionHeading
        eyebrow="Once upon our time"
        title="Every love story is beautiful. Ours is our favourite."
        copy="Not because it is perfect, but because every little turn led us here—to you, to this day, to forever."
      />
      <div className="relative mx-auto max-w-5xl">
        <div className="absolute bottom-0 left-5 top-0 w-px bg-[#cfb98f] md:left-1/2" />
        {story.map((chapter, index) => (
          <motion.article
            key={chapter.year}
            initial={{ opacity: 0, y: 50, rotate: index % 2 ? 2 : -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.75 }}
            className={`relative mb-20 grid gap-8 pl-12 md:grid-cols-2 md:items-center md:gap-20 md:pl-0 ${index % 2 ? "" : ""}`}
          >
            <span className="absolute left-[14px] top-8 z-10 h-3 w-3 rounded-full border-2 border-[#fffaf1] bg-[#b66b72] ring-1 ring-[#b69047] md:left-1/2 md:-translate-x-1/2" />
            <div className={`${index % 2 ? "md:order-2" : ""}`}>
              <div className={`polaroid ${index % 2 ? "rotate-[2deg]" : "-rotate-[2deg]"}`}>
                <img src={chapter.image} alt={chapter.title} className="h-72 w-full object-cover md:h-96" />
                <p className="pt-4 text-center font-hand text-xl text-[#7b5755]">{chapter.note}</p>
              </div>
            </div>
            <div className={`${index % 2 ? "md:order-1 md:text-right" : ""}`}>
              <p className="font-hand text-3xl text-[#b06a70]">{chapter.year}</p>
              <h3 className="mt-2 font-display text-3xl font-normal leading-tight text-[#4d3732] md:text-4xl">{chapter.title}</h3>
              <p className="mt-5 leading-7 text-[#77615c]">{chapter.copy}</p>
              <Heart className={`mt-6 h-5 w-5 text-[#b69047] ${index % 2 ? "md:ml-auto" : ""}`} fill="currentColor" strokeWidth={1} />
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Events() {
  return (
    <section id="events" className="relative overflow-hidden bg-[#f1ded8] px-5 py-24 md:py-36">
      <div className="absolute inset-0 paper-noise opacity-35" />
      <SectionHeading eyebrow="Five celebrations, one forever" title="Come for the vows. Stay for the dancing." />
      <div className="relative mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-6">
        {events.map((event, index) => (
          <motion.article
            key={event.name}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -7, rotate: index % 2 ? 0.5 : -0.5 }}
            className={`relative overflow-hidden p-7 shadow-[0_24px_50px_rgba(79,49,40,.13)] ${event.palette} ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${index % 2 ? "rounded-[6rem_1rem_1rem_1rem]" : "rounded-[1rem_1rem_6rem_1rem]"}`}
          >
            <div className={`absolute -right-10 -top-10 h-36 w-36 rounded-full border ${event.accent} opacity-25`} />
            <Flower2 className="mb-10 h-8 w-8 opacity-70" strokeWidth={1} />
            <p className="text-[10px] font-semibold uppercase tracking-[.28em] opacity-70">{event.kicker}</p>
            <h3 className="mt-2 font-display text-4xl font-normal">{event.name}</h3>
            <p className="mt-5 max-w-sm leading-6 opacity-80">{event.copy}</p>
            <div className={`mt-8 border-t ${event.accent} pt-5 text-sm opacity-90`}>
              <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4" /> {event.date}</p>
              <p className="mt-2 flex items-center gap-2"><MapPin className="h-4 w-4" /> {event.venue}</p>
              <p className="mt-3 font-hand text-lg">Dress: {event.dress}</p>
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${event.venue}, Udaipur`)}`}
              target="_blank"
              rel="noreferrer"
              className={`mt-6 inline-flex items-center gap-2 border-b ${event.accent} pb-1 text-[10px] font-bold uppercase tracking-[.2em]`}
            >
              Directions <ChevronRight className="h-3 w-3" />
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Countdown() {
  const calculate = () => {
    const distance = Math.max(0, weddingDate.getTime() - Date.now());
    return {
      days: Math.floor(distance / 86400000),
      hours: Math.floor((distance / 3600000) % 24),
      minutes: Math.floor((distance / 60000) % 60),
      seconds: Math.floor((distance / 1000) % 60),
    };
  };
  const [time, setTime] = useState(calculate);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(calculate()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#4c3134] px-5 py-24 text-[#fff8ec] md:py-32">
      <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:28px_28px]" />
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="relative mx-auto max-w-5xl text-center">
        <p className="font-hand text-3xl text-[#e8bfac]">Until we say “we do”</p>
        <div className="mt-10 grid grid-cols-4 gap-2 sm:gap-5">
          {Object.entries(time).map(([label, value]) => (
            <div key={label} className="border-x border-[#d9bd83]/30 py-3 sm:py-6">
              <AnimatePresence mode="popLayout">
                <motion.strong
                  key={value}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  className="block font-display text-4xl font-normal tabular-nums sm:text-6xl md:text-8xl"
                >
                  {String(value).padStart(2, "0")}
                </motion.strong>
              </AnimatePresence>
              <span className="mt-3 block text-[9px] uppercase tracking-[.25em] text-[#d8c9b5] sm:text-[11px]">{label}</span>
            </div>
          ))}
        </div>
        <p className="mt-10 text-xs uppercase tracking-[.3em] text-[#d8c9b5]">The Royal Bagh · Udaipur</p>
      </motion.div>
    </section>
  );
}

function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const change = (direction: number) => {
    setActive((current) => current === null ? 0 : (current + direction + photos.length) % photos.length);
  };

  return (
    <section id="gallery" className="bg-[#fffaf1] px-5 py-24 md:py-36">
      <SectionHeading eyebrow="Fragments of us" title="Some moments deserve to be kept forever." copy="A few sunlit pages from the story that brought us here." />
      <div className="mx-auto columns-2 max-w-6xl gap-3 md:columns-3 md:gap-5">
        {photos.map((photo, index) => (
          <motion.button
            type="button"
            key={photo.src}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (index % 3) * 0.1 }}
            onClick={() => setActive(index)}
            className={`group relative mb-3 block w-full overflow-hidden bg-[#eadbd0] text-left md:mb-5 ${index === 1 || index === 5 ? "rounded-[7rem_7rem_0_0]" : ""}`}
          >
            <img src={photo.src} alt={photo.alt} loading="lazy" className={`w-full object-cover transition duration-700 group-hover:scale-105 ${index % 3 === 0 ? "aspect-[3/4]" : index % 3 === 1 ? "aspect-square" : "aspect-[4/5]"}`} />
            <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/70 to-transparent p-5 pt-16 font-hand text-xl text-white transition-transform duration-300 group-hover:translate-y-0">
              {photo.caption}
            </span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {active !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo gallery lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] grid place-items-center bg-[#24191a]/95 p-4"
            onClick={() => setActive(null)}
          >
            <button type="button" onClick={() => setActive(null)} className="absolute right-5 top-5 rounded-full border border-white/30 p-3 text-white" aria-label="Close gallery"><X /></button>
            <button type="button" onClick={(event) => { event.stopPropagation(); change(-1); }} className="absolute left-3 rounded-full border border-white/30 p-2 text-white md:left-8 md:p-4" aria-label="Previous photo"><ChevronLeft /></button>
            <motion.figure key={active} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-[80vw]" onClick={(event) => event.stopPropagation()}>
              <img src={photos[active].src} alt={photos[active].alt} className="max-h-[78vh] max-w-full object-contain shadow-2xl" />
              <figcaption className="mt-4 text-center font-hand text-2xl text-[#fff8ec]">{photos[active].caption}</figcaption>
            </motion.figure>
            <button type="button" onClick={(event) => { event.stopPropagation(); change(1); }} className="absolute right-3 rounded-full border border-white/30 p-2 text-white md:right-8 md:p-4" aria-label="Next photo"><ChevronRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function GiftSurprise() {
  const [open, setOpen] = useState(false);
  return (
    <section className="overflow-hidden bg-[#ead8ce] px-5 py-20 text-center">
      <p className="font-hand text-2xl text-[#965965]">Psst... we left you something</p>
      <button type="button" onClick={() => setOpen(!open)} className={`gift-box relative mx-auto mt-9 block h-32 w-36 ${open ? "is-open" : ""}`} aria-expanded={open}>
        <span className="gift-lid" />
        <span className="gift-ribbon" />
        <span className="gift-base"><Gift className="mx-auto mt-10 h-8 w-8 text-[#fff7e9]" strokeWidth={1.2} /></span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto mt-8 max-w-lg">
            <Sparkles className="mx-auto h-6 w-6 text-[#b88d3e]" />
            <p className="mt-3 font-display text-3xl text-[#503733]">Your presence is our favourite present.</p>
            <p className="mt-3 text-sm leading-6 text-[#79605b]">Come with an open heart, comfortable dancing shoes, and one story about us we may have forgotten.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function RSVP() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="rsvp" className="relative overflow-hidden bg-[#8d4b54] px-5 py-24 text-[#fffaf1] md:py-36">
      <div className="absolute inset-0 paper-noise opacity-20" />
      <FloralCorner className="absolute -bottom-16 -left-12 w-72 text-[#e8cfa0] opacity-35" />
      <div className="relative mx-auto grid max-w-6xl gap-14 lg:grid-cols-[.75fr_1.25fr] lg:items-start">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[.34em] text-[#ead0a7]">Répondez s’il vous plaît</p>
          <h2 className="mt-5 font-display text-6xl font-normal leading-[.95] md:text-8xl">Will you join our story?</h2>
          <p className="mt-7 max-w-sm leading-7 text-[#f2dfd9]">Kindly reply by 20 September 2026. We cannot wait to celebrate, laugh, and dance with you.</p>
          <div className="mt-10 border-l border-[#e6c98f] pl-5 font-hand text-2xl text-[#f5d7bf]">
            With love,<br />Aanya & Rohan
          </div>
        </div>
        <div className="relative border border-[#f4dcd2]/40 bg-[#fffaf4] p-6 text-[#49332f] shadow-[0_30px_90px_rgba(42,17,20,.3)] sm:p-10">
          <div className="absolute inset-2 border border-[#c9a15b]/30 pointer-events-none" />
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form key="form" exit={{ opacity: 0, y: -15 }} onSubmit={submit} className="relative space-y-6">
                <div>
                  <label htmlFor="guest-name" className="form-label">Guest name</label>
                  <input id="guest-name" required value={name} onChange={(event) => setName(event.target.value)} className="form-input" placeholder="Your full name" />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="attendees" className="form-label">Number attending</label>
                    <select id="attendees" className="form-input">
                      <option>Just me</option><option>2 guests</option><option>3 guests</option><option>4 guests</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="diet" className="form-label">Dietary preference</label>
                    <select id="diet" className="form-input">
                      <option>Vegetarian</option><option>Vegan</option><option>Jain</option><option>No preference</option>
                    </select>
                  </div>
                </div>
                <fieldset>
                  <legend className="form-label">I will be dancing at</legend>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {events.map((event) => (
                      <label key={event.name} className="flex cursor-pointer items-center gap-2 border border-[#d7c3b9] px-3 py-3 text-sm transition hover:bg-[#f7eae2]">
                        <input type="checkbox" className="accent-[#8d4b54]" /> {event.name}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <label htmlFor="message" className="form-label">A note for the couple</label>
                  <textarea id="message" rows={3} className="form-input resize-none" placeholder="Share a wish, memory, or song request..." />
                </div>
                <p className="text-xs leading-5 text-[#846f69]">Demo mode: this preview does not have a database connected, so your response will be confirmed on this device only.</p>
                <button type="submit" className="inline-flex w-full items-center justify-center gap-3 bg-[#52373a] px-6 py-4 text-xs font-bold uppercase tracking-[.22em] text-white transition hover:bg-[#75454b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b69047] focus-visible:ring-offset-2">
                  Send my reply <Send className="h-4 w-4" />
                </button>
              </motion.form>
            ) : (
              <motion.div key="thanks" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} className="relative grid min-h-[520px] place-items-center text-center">
                <div>
                  <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#d9b8b2] text-[#633d42]">
                    <Check className="h-9 w-9" strokeWidth={1.5} />
                  </div>
                  <p className="mt-7 font-hand text-3xl text-[#a1515c]">Oh, happy day!</p>
                  <h3 className="mt-2 font-display text-4xl font-normal">Thank you, {name || "dear friend"}.</h3>
                  <p className="mx-auto mt-4 max-w-sm leading-7 text-[#745e59]">Your demo response is confirmed on this screen. Connect a backend before launch to collect guest replies.</p>
                  <button type="button" onClick={() => setSubmitted(false)} className="mt-8 border-b border-[#8d4b54] pb-1 text-xs font-bold uppercase tracking-[.2em]">Edit response</button>
                  {Array.from({ length: 14 }).map((_, index) => <i key={index} className={`confetti confetti-${(index % 7) + 1}`} />)}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <footer className="relative min-h-[90vh] overflow-hidden bg-[#2c2021] text-white">
      <img src={photos[3].src} alt="Wedding rings held among soft flowers" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#25191b] via-[#25191b]/45 to-[#25191b]/20" />
      <div className="relative z-10 flex min-h-[90vh] flex-col items-center justify-center px-5 py-24 text-center">
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-hand text-3xl text-[#efd2bd] md:text-4xl">And so, a new chapter begins...</motion.p>
        <motion.h2 initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="mt-5 font-display text-6xl font-normal md:text-9xl">Aanya <span className="text-[#d9b777]">&</span> Rohan</motion.h2>
        <p className="mt-7 max-w-md font-display text-lg italic leading-7 text-[#f4e8df]">Thank you for loving us, raising us, cheering for us, and now celebrating beside us.</p>
        <div className="mt-10 h-16 w-px bg-[#d9b777]" />
        <p className="mt-6 text-xs uppercase tracking-[.35em]">22 · 11 · 2026</p>
        <p className="mt-5 font-hand text-2xl text-[#efd2bd]">See you in Udaipur</p>
      </div>
    </footer>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<{ context: AudioContext; oscillators: OscillatorNode[]; gain: GainNode } | null>(null);
  const guest = useMemo(() => {
    const value = new URLSearchParams(window.location.search).get("guest");
    return value?.trim() || "dear friend";
  }, []);

  const stopMusic = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.gain.gain.setTargetAtTime(0, audio.context.currentTime, 0.08);
      window.setTimeout(() => audio.context.close(), 220);
      audioRef.current = null;
    }
    setMusicOn(false);
  };

  const toggleMusic = () => {
    if (musicOn) {
      stopMusic();
      return;
    }
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const gain = context.createGain();
    gain.gain.value = muted ? 0 : 0.025;
    gain.connect(context.destination);
    const oscillators = [261.63, 329.63, 392].map((frequency, index) => {
      const oscillator = context.createOscillator();
      const voiceGain = context.createGain();
      oscillator.type = index === 0 ? "sine" : "triangle";
      oscillator.frequency.value = frequency / 2;
      voiceGain.gain.value = index === 0 ? 0.7 : 0.18;
      oscillator.connect(voiceGain).connect(gain);
      oscillator.start();
      return oscillator;
    });
    audioRef.current = { context, oscillators, gain };
    setMusicOn(true);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (audioRef.current) {
      audioRef.current.gain.gain.setTargetAtTime(next ? 0 : 0.025, audioRef.current.context.currentTime, 0.08);
    }
  };

  useEffect(() => () => {
    if (audioRef.current) void audioRef.current.context.close();
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-[#d8a9aa] selection:text-[#3f292b]">
      <AnimatePresence>{!opened && <OpeningEnvelope onComplete={() => setOpened(true)} />}</AnimatePresence>
      {opened && <Navigation musicOn={musicOn} muted={muted} onMusic={toggleMusic} onMute={toggleMute} />}
      <Petals />
      <main>
        <Hero guest={guest} />
        <Story />
        <Events />
        <Countdown />
        <Gallery />
        <GiftSurprise />
        <RSVP />
      </main>
      <Closing />
    </div>
  );
}
