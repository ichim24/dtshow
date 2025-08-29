import React from "react";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, Ticket, Instagram, Music2, Mail } from "lucide-react";

// 👉 Înlocuiește datele de mai jos cu evenimentele tale reale
const EVENTS = [
  {
    id: 1,
    title: "The Final Bonfire",
    date: "Vineri, 12 Septembrie 2025",
    time: "22:00 — 05:00",
    venue: "No Name Beach, Timișoara",
    city: "Timișoara",
    image:
      "https://images.unsplash.com/photo-1508606572321-901ea443707f?q=80&w=1600&auto=format&fit=crop",
    ticketUrl: "https://www.livetickets.ro/", // schimbă cu link-ul real
    tags: ["open air", "house", "bonfire"],
  },
  {
    id: 2,
    title: "Ladies in Red Night",
    date: "Sâmbătă, 27 Septembrie 2025",
    time: "22:00 — 04:00",
    venue: "ALTfel Club",
    city: "Timișoara",
    image:
      "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?q=80&w=1600&auto=format&fit=crop",
    ticketUrl: "https://www.livetickets.ro/",
    tags: ["club", "party", "special offer"],
  },
  {
    id: 3,
    title: "White Party — Beach Edition",
    date: "Sâmbătă, 11 Octombrie 2025",
    time: "21:00 — 03:00",
    venue: "No Name Beach",
    city: "Timișoara",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1600&auto=format&fit=crop",
    ticketUrl: "https://www.livetickets.ro/",
    tags: ["dress code: white", "electro", "beach"],
  },
];

const Nav = () => (
  <nav className="fixed inset-x-0 top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/30 bg-black/50">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <a href="#home" className="text-xl font-bold tracking-tight text-white">DT<span className="text-fuchsia-400">Show</span></a>
      <div className="hidden md:flex items-center gap-6 text-sm text-white/80">
        <a href="#events" className="hover:text-white">Evenimente</a>
        <a href="#about" className="hover:text-white">Despre</a>
        <a href="#gallery" className="hover:text-white">Galerie</a>
        <a href="#contact" className="hover:text-white">Contact</a>
        <a href="#tickets" className="inline-flex items-center gap-2 rounded-full bg-fuchsia-500 px-4 py-2 font-medium text-white hover:bg-fuchsia-400 transition"><Ticket size={16}/>Bilete</a>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section id="home" className="relative min-h-[85vh] flex items-center overflow-hidden">
    <img
      src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2000&auto=format&fit=crop"
      alt="Crowd party"
      className="absolute inset-0 h-full w-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
    <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 text-white">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl sm:text-6xl font-extrabold tracking-tight"
      >
        Nopți pe care <span className="text-fuchsia-400">nu le uiți</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-4 max-w-2xl text-lg text-white/80"
      >
        Community-driven parties, ediții tematice, artiști invitați și vibe autentic. Următorul event e aproape — ia-ți biletul!
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-8 flex flex-wrap gap-4"
      >
        <a href="#events" className="rounded-full bg-white/10 px-5 py-3 text-white hover:bg-white/20 transition inline-flex items-center gap-2"><CalendarDays size={18}/> Vezi evenimente</a>
        <a href="https://www.instagram.com/dtshow.official" target="_blank" rel="noreferrer" className="rounded-full bg-fuchsia-500 px-5 py-3 text-white hover:bg-fuchsia-400 transition inline-flex items-center gap-2"><Instagram size={18}/> Urmărește-ne</a>
      </motion.div>
    </div>
  </section>
);

const EventCard = ({ event }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="group relative overflow-hidden rounded-2xl bg-zinc-900 ring-1 ring-white/10 hover:ring-fuchsia-500/40 shadow-xl"
  >
    <div className="relative h-56 w-full">
      <img src={event.image} alt={event.title} className="h-full w-full object-cover transition scale-100 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
        <div className="text-white/90 text-sm flex items-center gap-2"><CalendarDays size={16}/> {event.date}</div>
        <div className="text-white/80 text-xs">{event.time}</div>
      </div>
    </div>
    <div className="p-5">
      <h3 className="text-white text-lg font-semibold">{event.title}</h3>
      <div className="mt-1 flex items-center gap-2 text-white/70 text-sm"><MapPin size={16}/> {event.venue}{event.city ? `, ${event.city}` : ""}</div>
      <div className="mt-3 flex flex-wrap gap-2">
        {event.tags?.map((t) => (
          <span key={t} className="text-xs rounded-full bg-white/10 px-2 py-1 text-white/80">#{t}</span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <a
          href={event.ticketUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-fuchsia-500 px-4 py-2 text-sm font-medium text-white hover:bg-fuchsia-400"
        >
          <Ticket size={16}/> Cumpără bilet
        </a>
        <a href="#contact" className="text-sm text-white/70 hover:text-white">Detalii & RSVP</a>
      </div>
    </div>
  </motion.div>
);

const Events = () => (
  <section id="events" className="bg-black py-20">
    <div className="mx-auto max-w-7xl px-6">
      <div className="flex items-end justify-between">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">Evenimente</h2>
        <a id="tickets" href="https://www.livetickets.ro/" target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20"><Ticket size={16}/> Toate biletele</a>
      </div>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {EVENTS.map((e) => (
          <EventCard key={e.id} event={e} />
        ))}
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="bg-gradient-to-b from-black to-zinc-950 py-20">
    <div className="mx-auto max-w-6xl px-6 text-white">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold">DT<span className="text-fuchsia-400">Show</span></h2>
          <p className="mt-4 text-white/80">
            Organizăm party-uri și experiențe care aduc împreună comunitatea: teme fresh, invitați surpriză, muzică ce te ridică de pe loc. Suntem about good vibes & siguranță.
          </p>
          <ul className="mt-6 space-y-2 text-white/80">
            <li className="flex items-center gap-2"><Music2 size={18}/> Main: house / dance / pop edits</li>
            <li className="flex items-center gap-2"><Music2 size={18}/> Collab ready: DJ set-uri, brand nights, students specials</li>
            <li className="flex items-center gap-2"><Music2 size={18}/> Parteneri biletărie: LiveTickets</li>
          </ul>
        </div>
        <div className="rounded-2xl overflow-hidden ring-1 ring-white/10">
          <img src="https://images.unsplash.com/photo-1517230878791-4d28214057c2?q=80&w=1600&auto=format&fit=crop" alt="About us" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  </section>
);

const Gallery = () => (
  <section id="gallery" className="bg-black py-20">
    <div className="mx-auto max-w-7xl px-6">
      <h2 className="text-3xl sm:text-4xl font-bold text-white">Galerie</h2>
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
        {[1,2,3,4,5,6,7,8].map((i) => (
          <div key={i} className="aspect-[4/5] overflow-hidden rounded-xl ring-1 ring-white/10">
            <img
              src={`https://images.unsplash.com/photo-15${i}046566${i}006-fcebe0257c3f?q=80&w=1200&auto=format&fit=crop`}
              alt={`Gallery ${i}`}
              className="h-full w-full object-cover hover:scale-105 transition"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Newsletter = () => (
  <section className="bg-gradient-to-b from-zinc-950 to-black py-16">
    <div className="mx-auto max-w-2xl px-6 text-center">
      <h3 className="text-2xl font-semibold text-white">Fii primul care află!</h3>
      <p className="mt-2 text-white/70">Primești doar anunțuri despre evenimente și bilete early-bird.</p>
      <form className="mt-6 flex gap-2">
        <input
          type="email"
          placeholder="email@exemplu.ro"
          className="flex-1 rounded-xl bg-white/5 px-4 py-3 text-white ring-1 ring-white/10 placeholder:text-white/40 focus:outline-none focus:ring-fuchsia-500"
        />
        <button type="submit" className="rounded-xl bg-fuchsia-500 px-5 py-3 font-medium text-white hover:bg-fuchsia-400">Abonează-mă</button>
      </form>
      <p className="mt-2 text-xs text-white/50">Prin abonare ești de acord cu politica de confidențialitate.</p>
    </div>
  </section>
);

const Footer = () => (
  <footer id="contact" className="bg-black border-t border-white/10 py-10">
    <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-3 gap-8 items-center">
      <div className="text-white/80">
        <div className="text-xl font-bold text-white">DT<span className="text-fuchsia-400">Show</span></div>
        <p className="mt-2 text-sm">Pentru booking & parteneriate:</p>
        <a href="mailto:contact@dtshow.ro" className="inline-flex items-center gap-2 text-white hover:text-fuchsia-300 mt-2"><Mail size={16}/> contact@dtshow.ro</a>
      </div>
      <div className="text-white/80 text-sm">
        <p className="font-semibold text-white mb-2">Locații favorite</p>
        <p>ALTfel Club — Timișoara</p>
        <p>No Name Beach — Timișoara</p>
      </div>
      <div className="flex md:justify-end gap-3">
        <a href="https://www.instagram.com/dtshow.official" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-white hover:bg-white/20"><Instagram size={18}/> Instagram</a>
        <a href="https://www.tiktok.com/@dt.show" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-white hover:bg-white/20">TikTok</a>
      </div>
    </div>
    <div className="mt-8 text-center text-xs text-white/50">© {new Date().getFullYear()} DTShow. Toate drepturile rezervate.</div>
  </footer>
);

export default function DTShowSite() {
  return (
    <div className="min-h-screen bg-black font-sans">
      <Nav />
      <Hero />
      <Events />
      <About />
      <Gallery />
      <Newsletter />
      <Footer />
    </div>
  );
}
