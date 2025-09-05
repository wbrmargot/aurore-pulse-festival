import React from "react";
import { useState, useMemo } from "react";
import { Music, Ticket, MapPin, Instagram, Youtube, Twitch, Info, ShieldCheck, Calendar, Clock, Phone, Mail, Globe, Sparkles, Sun, Moon, Leaf } from "lucide-react";
import { motion } from "framer-motion";

// --- THEME ---
const brand = {
  name: "Aurora Pulse Festival",
  tagline: "Feel the light. Join the pulse.",
  colors: {
    bg: "from-fuchsia-600 via-violet-600 to-indigo-600",
    accent: "bg-gradient-to-r from-cyan-400 to-emerald-400",
  },
  dates: "25–27 Juillet 2026",
  location: "Parc des Lumières, Lyon, France",
};

const nav = [
  { id: "home", label: "Accueil" },
  { id: "lineup", label: "Line-up" },
  { id: "tickets", label: "Billetterie" },
  { id: "info", label: "Infos" },
  { id: "sustain", label: "Durable" },
  { id: "live", label: "Live" },
  { id: "faq", label: "FAQ" },
];

const tiers = [
  { name: "Pass Jour", price: "59€", perks: ["Accès 1 jour", "Scènes A/B", "Eau gratuite"] },
  { name: "Pass 3 Jours", price: "149€", perks: ["Accès complet", "Casier inclus", "Navette urbaine"] },
  { name: "VIP Aurora", price: "289€", perks: ["Plateforme VIP", "Fast-track", "Lounge & softs"] },
];

const lineup = [
  {
    day: "Vendredi",
    acts: [
      { time: "18:00", name: "DADA (FR)", stage: "A", genre: "Techno Mélodique" },
      { time: "19:30", name: "Neon Vortex", stage: "B", genre: "House" },
      { time: "21:00", name: "Crystal Engines", stage: "A", genre: "EDM" },
      { time: "23:00", name: "Nova Pulse", stage: "Main", genre: "Techno" },
    ],
  },
  {
    day: "Samedi",
    acts: [
      { time: "17:30", name: "Solaris", stage: "B", genre: "Disco/House" },
      { time: "19:00", name: "Artemis ", stage: "A", genre: "Bass" },
      { time: "21:30", name: "Eclipse Collective", stage: "Main", genre: "Progressive" },
      { time: "00:00", name: "Dawn Raver", stage: "A", genre: "Hard Techno" },
    ],
  },
  {
    day: "Dimanche",
    acts: [
      { time: "16:30", name: "Liquid Roads", stage: "B", genre: "Deep House" },
      { time: "18:00", name: "Kaleido", stage: "Main", genre: "Electro Pop" },
      { time: "20:00", name: "Zenith x Helia", stage: "A", genre: "Techno" },
      { time: "22:00", name: "Closing All Stars", stage: "Main", genre: "B2B Set" },
    ],
  },
];

const faqs = [
  {
    q: "Y a-t-il un camping ?",
    a: "Oui, un eco-camping à 10 min à pied. Réservation lors de l'achat du pass.",
  },
  { q: "Le festival est-il cashless ?", a: "Oui, paiement par bracelet RFID sur tout le site." },
  { q: "Accès PMR ?", a: "Plateformes réservées, toilettes PMR, places de parking dédiées." },
  {
    q: "Peut-on apporter de l'eau ?",
    a: "Bouteille souple vide autorisée. Points d'eau gratuits sur site.",
  },
];

function Badge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-xs text-white/90 backdrop-blur">
      {children}
    </span>
  );
}

function Section({ id, title, icon, children }) {
  return (
    <section id={id} className="scroll-mt-24 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-2xl bg-white/10 p-2">
            {icon}
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-white">{title}</h2>
        </div>
        <div className="text-white/90">{children}</div>
      </div>
    </section>
  );
}

function TicketCard({ t }) {
  return (
    <motion.div whileHover={{ y: -6 }} className="rounded-2xl bg-white/10 p-6 shadow-lg ring-1 ring-white/10">
      <div className="mb-2 text-lg font-semibold text-white">{t.name}</div>
      <div className="mb-4 text-3xl font-bold">{t.price}</div>
      <ul className="mb-6 space-y-1 text-sm text-white/80 list-disc list-inside">
        {t.perks.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <button className="w-full rounded-xl px-4 py-2 font-medium text-black transition hover:opacity-90 bg-gradient-to-r from-amber-300 to-yellow-300">
        Réserver
      </button>
    </motion.div>
  );
}

function Nav({ current, onJump }) {
  return (
    <div className="sticky top-0 z-40 w-full border-b border-white/10 bg-black/40 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#home" onClick={(e)=>{e.preventDefault(); onJump("home");}} className="flex items-center gap-3">
          <Logo />
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={(e)=>{e.preventDefault(); onJump(n.id);}}
              className={`rounded-xl px-3 py-2 text-sm font-medium text-white/80 hover:text-white ${
                current === n.id ? "bg-white/10 text-white" : ""
              }`}
            >
              {n.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-fuchsia-500 via-violet-500 to-cyan-400 shadow">
        <Sparkles className="h-5 w-5 text-white" />
      </div>
      <div className="text-white">
        <div className="text-sm leading-4">{brand.name}</div>
        <div className="text-[10px] opacity-70">{brand.tagline}</div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <div className="relative isolate overflow-hidden">
      <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${brand.colors.bg} opacity-90`} />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-24 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <Badge>
            <Calendar className="h-4 w-4" /> {brand.dates}
          </Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {brand.name}
          </h1>
          <p className="mt-3 text-white/90">{brand.tagline}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-white/90">
            <Badge>
              <MapPin className="h-4 w-4" /> {brand.location}
            </Badge>
            <Badge>
              <ShieldCheck className="h-4 w-4" /> Cashless • PMR • Eau gratuite
            </Badge>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#tickets" className="rounded-xl bg-white px-5 py-3 font-semibold text-black shadow hover:opacity-90">Acheter un pass</a>
            <a href="#lineup" className="rounded-xl border border-white/50 px-5 py-3 font-semibold text-white hover:bg-white/10">Voir le line-up</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="relative">
          <div className="aspect-video w-full overflow-hidden rounded-3xl bg-black/40 ring-1 ring-white/20">
            <img
              src="https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1600&auto=format&fit=crop"
              alt="Crowd and lights"
              className="h-full w-full object-cover opacity-90"
            />
          </div>
          <div className="pointer-events-none absolute -inset-6 -z-10 blur-3xl">
            <div className="h-full w-full bg-gradient-to-tr from-pink-500/40 via-indigo-500/40 to-cyan-400/40" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Lineup() {
  return (
    <div className="space-y-8">
      {lineup.map((d) => (
        <div key={d.day} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white">{d.day}</h3>
            <Badge>
              <Clock className="h-4 w-4" /> Horaires susceptibles d'évoluer
            </Badge>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {d.acts.map((a) => (
              <motion.div key={a.name + a.time} whileHover={{ scale: 1.02 }} className="flex items-center justify-between rounded-2xl bg-black/40 p-4 ring-1 ring-white/10">
                <div>
                  <div className="text-sm text-white/70">{a.time} • Scène {a.stage}</div>
                  <div className="text-lg font-semibold text-white">{a.name}</div>
                  <div className="text-xs text-white/60">{a.genre}</div>
                </div>
                <Music className="h-6 w-6 text-white/60" />
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Tickets() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {tiers.map((t) => (
        <TicketCard key={t.name} t={t} />
      ))}
    </div>
  );
}

function InfoBlock() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
        <div className="mb-2 font-semibold">Accès</div>
        <p className="text-sm text-white/80">Tram T3 arrêt "Lumières" • Navettes gratuites depuis Part-Dieu • Parking vélos surveillé • Navette nocturne</p>
      </div>
      <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
        <div className="mb-2 font-semibold">Cashless & Sécurité</div>
        <p className="text-sm text-white/80">Bracelet RFID, fouilles à l'entrée, consignes 1L max, équipe secouriste présente 24/24.</p>
      </div>
      <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
        <div className="mb-2 font-semibold">Contact</div>
        <p className="text-sm text-white/80 flex items-center gap-2"><Mail className="h-4 w-4" /> hello@aurorapulse.fr</p>
        <p className="text-sm text-white/80 flex items-center gap-2"><Phone className="h-4 w-4" /> +33 4 72 00 00 00</p>
      </div>
    </div>
  );
}

function Sustain() {
  const items = [
    { icon: <Leaf className="h-5 w-5" />, title: "Énergie & Scènes", text: "Électricité 100% renouvelable, éclairage LED, plan sobriété." },
    { icon: <Globe className="h-5 w-5" />, title: "Mobilité", text: "50% des pass incluent un titre TCL, parking vélos x500, covoiturage partenaire." },
    { icon: <ShieldCheck className="h-5 w-5" />, title: "Déchets", text: "Gobelets réutilisables, tri à la source, compost des bio-déchets." },
    { icon: <Sun className="h-5 w-5" />, title: "Bien-être", text: "Eau gratuite, zones chill, stand prévention, espace safe + écoute." },
  ];
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((it) => (
        <div key={it.title} className="flex items-start gap-4 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
          <div className="rounded-xl bg-white/10 p-2 text-white">{it.icon}</div>
          <div>
            <div className="font-semibold text-white">{it.title}</div>
            <div className="text-sm text-white/80">{it.text}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Socials() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href="#" className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-white hover:bg-white/20">
        <Instagram className="h-4 w-4" /> @aurorapulse
      </a>
      <a href="#" className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-white hover:bg-white/20">
        <Youtube className="h-4 w-4" /> /AuroraPulseLive
      </a>
      <a href="#" className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-white hover:bg-white/20">
        <Twitch className="h-4 w-4" /> /aurorapulse_tv
      </a>
    </div>
  );
}

function Live() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
        <div className="mb-2 flex items-center gap-2 text-white"><Youtube className="h-5 w-5"/> YouTube – Diffusion</div>
        <div className="aspect-video w-full overflow-hidden rounded-xl bg-black/60">
          {/* Remplace l'ID vidéo ci-dessous par ta propre vidéo YouTube */}
          <iframe
            className="h-full w-full"
            src="https://www.youtube.com/embed/5qap5aO4i9A"
            title="YouTube live"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
      <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
        <div className="mb-2 flex items-center gap-2 text-white"><Twitch className="h-5 w-5"/> Twitch – Backstage</div>
        <div className="aspect-video w-full overflow-hidden rounded-xl bg-black/60">
          {/* Pour Twitch, adapte le paramètre parent à ton domaine final */}
          <iframe
            className="h-full w-full"
            src="https://player.twitch.tv/?channel=monstercat&parent=localhost"
            title="Twitch stream"
            frameBorder="0"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 py-10 text-white/70">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 text-sm">{brand.dates} • {brand.location}</p>
          <div className="mt-4"><Socials /></div>
        </div>
        <div>
          <div className="mb-2 font-semibold text-white">Liens</div>
          <ul className="space-y-1 text-sm">
            {nav.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} className="hover:text-white">{n.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-2 font-semibold text-white">Contact</div>
          <p className="text-sm">Mail : hello@aurorapulse.fr<br/>Pro : partenariats@aurorapulse.fr</p>
          <p className="mt-2 text-xs">© {new Date().getFullYear()} {brand.name}. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

export default function AuroraPulseFestival() {
  const [current, setCurrent] = useState("home");

  const scrollTo = (id) => {
    setCurrent(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Nav current={current} onJump={scrollTo} />
      <div id="home"><Hero /></div>

      <Section id="lineup" title="Line-up 2026" icon={<Music className="h-5 w-5 text-white" />}> 
        <Lineup />
      </Section>

      <Section id="tickets" title="Billetterie" icon={<Ticket className="h-5 w-5 text-white" />}> 
        <Tickets />
      </Section>

      <Section id="info" title="Infos pratiques" icon={<Info className="h-5 w-5 text-white" />}> 
        <InfoBlock />
      </Section>

      <Section id="sustain" title="Engagement durable" icon={<ShieldCheck className="h-5 w-5 text-white" />}> 
        <Sustain />
      </Section>

      <Section id="live" title="Live & Replays" icon={<Youtube className="h-5 w-5 text-white" />}> 
        <Live />
      </Section>

      <Section id="faq" title="FAQ" icon={<Info className="h-5 w-5 text-white" />}> 
        <div className="divide-y divide-white/10 rounded-2xl bg-white/5 ring-1 ring-white/10">
          {faqs.map((f) => (
            <details key={f.q} className="group p-4">
              <summary className="cursor-pointer list-none font-medium text-white transition group-open:opacity-70">{f.q}</summary>
              <p className="mt-2 text-sm text-white/80">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Footer />
    </div>
  );
}
