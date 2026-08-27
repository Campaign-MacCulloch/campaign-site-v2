import { useState, Fragment } from "react";
import { Menu, X, ChevronRight, Mail, ArrowRight, Send } from "lucide-react";
import IanPhoto from "../imports/Ian_at_Sunset_Edit1.png";
import HeadshotPhoto from "../imports/outdoor_headshot.jpg";

// ─── Brand motif ─────────────────────────────────────────────────────────────
function CampaignMotif({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 80" className={className} aria-hidden="true" fill="none">
      <path d="M10 55 C75 15 185 15 250 55" stroke="#6BAA5A" strokeWidth="14" strokeLinecap="round" />
      <path d="M10 75 C75 35 185 35 250 75" stroke="#5B9BD5" strokeWidth="10" strokeLinecap="round" />
    </svg>
  );
}

// ─── Section chapter accent ───────────────────────────────────────────────────
function SectionAccent() {
  return (
    <div className="mb-6">
      <svg width="44" height="16" viewBox="0 0 44 16" fill="none" aria-hidden="true">
        <path d="M2 10 C12 3 32 3 42 10" stroke="#6BAA5A" strokeWidth="3" strokeLinecap="round" />
        <path d="M2 15 C12 8 32 8 42 15" stroke="#5B9BD5" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

// ─── Contact Modal ────────────────────────────────────────────────────────────
function ContactModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const body = new URLSearchParams({ "form-name": "contact", name, email, subject, message });
      await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    }
    setLoading(false);
  };

  const fieldCls = "w-full bg-[#F4F7F8] border border-border rounded-xl px-4 py-3 text-[#0D2B4D] font-[Montserrat] font-400 placeholder:text-[#6E7781] focus:outline-none focus:ring-2 focus:ring-[#5B9BD5] focus:border-transparent transition text-sm";
  const lCls = "block font-[Montserrat] font-600 text-sm text-[#0D2B4D] mb-1.5";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="bg-[#0D2B4D] px-8 py-6 flex items-center justify-between">
          <div>
            <h2 className="font-[Montserrat] font-700 text-xl text-white">Contact Ian</h2>
            <p className="font-[Montserrat] font-400 text-white/60 text-sm mt-0.5">We'll get back to you as soon as possible.</p>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white transition-colors p-1">
            <X size={22} />
          </button>
        </div>
        <div className="px-8 py-6">
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 bg-[#6BAA5A]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Send size={24} className="text-[#6BAA5A]" />
              </div>
              <h3 className="font-[Montserrat] font-700 text-lg text-[#0D2B4D] mb-2">Message sent!</h3>
              <p className="font-[Montserrat] font-400 text-[#6E7781] text-sm">Thanks for reaching out. Ian will be in touch soon.</p>
              <button onClick={onClose} className="mt-6 bg-[#6BAA5A] hover:bg-[#5a9549] text-white font-[Montserrat] font-600 px-6 py-2.5 rounded-xl transition-colors text-sm">
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} data-netlify="true" name="contact" className="space-y-4">
              <input type="hidden" name="form-name" value="contact" />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={lCls}>Name <span className="text-[#6BAA5A]">*</span></label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" required className={fieldCls} />
                </div>
                <div>
                  <label className={lCls}>Email <span className="text-[#6BAA5A]">*</span></label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" required className={fieldCls} />
                </div>
              </div>
              <div>
                <label className={lCls}>Subject <span className="text-[#6BAA5A]">*</span></label>
                <input type="text" value={subject} onChange={e => setSubject(e.target.value)} placeholder="What's this about?" required className={fieldCls} />
              </div>
              <div>
                <label className={lCls}>Message <span className="text-[#6BAA5A]">*</span></label>
                <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Your message…" required rows={4} className={`${fieldCls} resize-none`} />
              </div>
              <button type="submit" disabled={loading}
                className="w-full bg-[#6BAA5A] hover:bg-[#5a9549] disabled:opacity-60 text-white font-[Montserrat] font-600 py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 text-base">
                {loading ? "Sending…" : "Send Ian a Message"} {!loading && <Send size={16} />}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── 01 Nav ───────────────────────────────────────────────────────────────────
function Nav({ onContactOpen }: { onContactOpen: () => void }) {
  const [open, setOpen] = useState(false);
  const navLinks = [
    { label: "Priorities", href: "#priorities" },
    { label: "About Ian", href: "#about" },
    { label: "News", href: "#updates" },
  ];
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="max-w-[1200px] mx-auto px-6 h-[88px] flex items-center justify-between">
        <a href="#top" className="flex items-center gap-4">
          <div className="flex flex-col leading-none">
            <span className="font-[Montserrat] font-700 text-2xl tracking-widest text-[#0D2B4D] uppercase">IAN</span>
            <span className="font-[Montserrat] font-700 text-3xl text-[#0D2B4D] -mt-1">MacCulloch</span>
          </div>
          <span className="hidden sm:block text-sm font-[Montserrat] font-600 text-[#6BAA5A] border-l border-border pl-4">
            for Collingwood Council
          </span>
        </a>
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map(l => (
            <a key={l.label} href={l.href} className="font-[Montserrat] font-600 text-base text-[#0D2B4D] hover:text-[#6BAA5A] transition-colors">
              {l.label}
            </a>
          ))}
          <button onClick={onContactOpen} className="font-[Montserrat] font-600 text-base text-[#0D2B4D] hover:text-[#6BAA5A] transition-colors">
            Contact
          </button>
          <a href="#get-involved" className="bg-[#6BAA5A] hover:bg-[#5a9549] text-white font-[Montserrat] font-600 text-base px-5 py-2.5 rounded-lg transition-colors">
            Get Involved
          </a>
        </div>
        <button className="lg:hidden text-[#0D2B4D] p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-white border-t border-border px-6 py-4 flex flex-col gap-4">
          {navLinks.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="font-[Montserrat] font-600 text-sm text-[#0D2B4D]">
              {l.label}
            </a>
          ))}
          <button onClick={() => { setOpen(false); onContactOpen(); }} className="font-[Montserrat] font-600 text-sm text-[#0D2B4D] text-left">
            Contact
          </button>
          <a href="#get-involved" onClick={() => setOpen(false)} className="font-[Montserrat] font-600 text-sm text-white bg-[#0D2B4D] px-4 py-2 rounded-lg text-center">
            Support
          </a>
          <a href="#get-involved" onClick={() => setOpen(false)} className="font-[Montserrat] font-600 text-sm text-white bg-[#6BAA5A] px-4 py-2 rounded-lg text-center">
            Get Involved
          </a>
        </div>
      )}
    </nav>
  );
}

// ─── 02 Hero ──────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="top" className="relative bg-[#0D2B4D] pt-[88px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1569183602815-9c69e4fa776f?w=1600&h=900&fit=crop&auto=format"
          alt=""
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D2B4D] via-[#0D2B4D]/95 to-[#0D2B4D]/80" />
      </div>
      <div className="relative max-w-[1200px] mx-auto px-6 py-20 lg:py-24">
        <div className="grid lg:grid-cols-[7fr_5fr] gap-10 lg:gap-16 items-center">
          {/* Left — text */}
          <div className="flex flex-col gap-6">
            <p className="font-[Montserrat] font-600 text-sm tracking-[0.2em] text-[#6BAA5A] uppercase">
              Building New Opportunities on Strong Foundations
            </p>
            <h1 className="font-[Montserrat] font-700 text-[2.5rem] lg:text-[3.25rem] text-white leading-[1.1]">
              Keeping Collingwood affordable, managing growth and investing in the community we want to live in.
            </h1>
            <p className="font-[Montserrat] font-400 text-lg text-white/70 leading-relaxed max-w-xl">
              Collingwood is growing. I believe we can manage that growth while protecting what makes our community special, keeping taxes reasonable and building the facilities and infrastructure residents need.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a href="#priorities" className="inline-flex items-center gap-2 bg-[#6BAA5A] hover:bg-[#5a9549] text-white font-[Montserrat] font-600 px-7 py-4 rounded-xl transition-colors text-base">
                My Priorities <ArrowRight size={18} />
              </a>
              <a href="#about" className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-white/60 text-white font-[Montserrat] font-600 px-7 py-4 rounded-xl transition-colors text-base">
                Meet Ian
              </a>
            </div>
          </div>
          {/* Right — headshot */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[400px]">
              <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: "5/4" }}>
                <img src={HeadshotPhoto} alt="Ian MacCulloch" className="w-full h-full object-cover object-top" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-[#0D2B4D]/85 backdrop-blur-sm rounded-xl px-5 py-3">
                <p className="font-[Montserrat] font-700 text-white text-base">Ian MacCulloch</p>
                <p className="font-[Montserrat] font-600 text-[#6BAA5A] text-sm">for Collingwood Council</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Priority modal data ──────────────────────────────────────────────────────
const priorityModals = [
  {
    label: "Priority One",
    title: "Plan for Growth",
    color: "#6BAA5A",
    intro: [
      "Collingwood is going to grow. The question is how we ensure that growth strengthens the community we already have while creating new opportunities for the people who will call Collingwood home in the future.",
      "Growth needs to be coordinated with infrastructure, transportation, municipal services and community amenities. Planning ahead gives us the opportunity to shape growth rather than simply respond to it.",
    ],
    focusAreas: [
      { heading: "Infrastructure That Keeps Pace", desc: "Roads, water, wastewater and other municipal infrastructure need to be planned alongside new development so that our community has the capacity it needs as Collingwood grows." },
      { heading: "More Housing Choices", desc: "We need to enable a full range of housing options for young people, families, workers and older residents who want to remain in Collingwood as their needs change." },
      { heading: "Transportation and Connectivity", desc: "Growth should support a transportation network that works for drivers, pedestrians and cyclists, with better connections between neighbourhoods, employment areas, recreation and the downtown." },
      { heading: "Complete Neighbourhoods", desc: "New neighbourhoods should be planned as communities, with access to parks, trails, services, recreation and everyday needs." },
      { heading: "Long-Term Planning", desc: "Plan infrastructure and community investments with Collingwood's future in mind, so we are ready for the opportunities and needs that come with growth over the next 10, 20 and 30 years." },
    ],
    closing: "By planning ahead, we can make growth work for Collingwood and build the infrastructure, neighbourhoods and services our community will need for the future.",
  },
  {
    label: "Priority Two",
    title: "Build a Stronger Local Economy",
    color: "#0D2B4D",
    intro: [
      "A strong community needs a strong local economy.",
      "As Collingwood grows, we have an opportunity to attract new businesses, investment and employment while strengthening the businesses that are already here.",
      "Growing our commercial and employment base can create more opportunities for residents and help build a broader municipal tax base to support the services and infrastructure our community needs.",
    ],
    focusAreas: [
      { heading: "Attract Business and Investment", desc: "Create an environment that makes Collingwood an attractive place for businesses and entrepreneurs to invest, grow and create jobs." },
      { heading: "Grow the Commercial Tax Base", desc: "Residential growth should be accompanied by commercial and employment growth so that the cost of municipal services is supported by a broader tax base." },
      { heading: "Support Local Business", desc: "Work with local businesses and entrepreneurs to reduce unnecessary barriers, encourage investment and help create conditions for long-term success." },
      { heading: "Build on Collingwood's Strengths", desc: "Use Collingwood's existing advantages — including tourism, recreation, health services, Georgian Bay, our historic downtown and regional location — to create new economic opportunities." },
      { heading: "Maximize Community Assets for the Future", desc: "Municipal lands, infrastructure and other community assets should be used strategically to support economic development and long-term community goals, while building on major opportunities such as the new Regional Hospital and a future Health & Wellness Hub." },
    ],
    closing: "A stronger local economy means more opportunity, more investment and a broader tax base to help support Collingwood's future.",
  },
  {
    label: "Priority Three",
    title: "Invest in a Strong Community",
    color: "#5B9BD5",
    intro: [
      "Growth and economic development should ultimately improve quality of life.",
      "As Collingwood changes, we need to continue investing in the facilities, public spaces and services that make this a great place to live while ensuring those investments are financially responsible and deliver long-term value.",
    ],
    focusAreas: [
      { heading: "Recreation and Community Facilities", desc: "Plan recreation and community facilities around both current needs and future population growth, with investments that provide meaningful value to residents." },
      { heading: "Parks, Trails and Public Spaces", desc: "Continue building a connected network of parks, trails, waterfront spaces and public areas that support active living and bring people together." },
      { heading: "A Vibrant Downtown and Waterfront", desc: "Protect and strengthen the places that make Collingwood distinctive while creating opportunities for more activity, investment and year-round use." },
      { heading: "Services for a Growing Community", desc: "Municipal services should evolve as the community grows, with thoughtful planning around changing demographics and community needs." },
      { heading: "Responsible Investment", desc: "Major municipal spending should have clear objectives, realistic long-term operating costs and measurable benefits for the community." },
    ],
    closing: "Our goal should be a growing community that remains connected, active, welcoming and financially sustainable.",
  },
];

// ─── Priority Modal overlay ───────────────────────────────────────────────────
function PriorityModal({ modal, onClose }: { modal: typeof priorityModals[0]; onClose: () => void }) {
  const handleKey = (e: React.KeyboardEvent) => { if (e.key === "Escape") onClose(); };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-8" onKeyDown={handleKey}>
      <div className="absolute inset-0 bg-black/65 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-white rounded-t-2xl px-8 pt-8 pb-6 border-b border-border z-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-[Montserrat] font-700 text-xs tracking-[0.2em] uppercase mb-2" style={{ color: modal.color }}>
                {modal.label}
              </p>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-8 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: modal.color }} />
              </div>
              <h2 className="font-[Montserrat] font-700 text-2xl lg:text-[2rem] text-[#081C33] leading-tight">
                {modal.title}
              </h2>
            </div>
            <button onClick={onClose}
              className="flex-shrink-0 w-9 h-9 rounded-full border border-border flex items-center justify-center text-[#6E7781] hover:text-[#0D2B4D] hover:border-[#0D2B4D] transition-colors mt-1">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-8 py-8 flex flex-col gap-8">
          {/* Intro */}
          <div className="space-y-4">
            {modal.intro.map((para, i) => (
              <p key={i} className="font-[Montserrat] font-400 text-base lg:text-lg text-[#263746] leading-relaxed">{para}</p>
            ))}
          </div>

          {/* Focus areas */}
          <div>
            <p className="font-[Montserrat] font-700 text-sm tracking-[0.2em] uppercase mb-5" style={{ color: modal.color }}>
              Areas of Focus
            </p>
            <div className="space-y-4">
              {modal.focusAreas.map(area => (
                <div key={area.heading} className="flex gap-4 p-5 rounded-xl bg-[#F4F7F8] border border-border">
                  <div className="w-1 rounded-full flex-shrink-0 mt-1" style={{ backgroundColor: modal.color, minHeight: "1.25rem" }} />
                  <div>
                    <h3 className="font-[Montserrat] font-700 text-base text-[#081C33] mb-1">{area.heading}</h3>
                    <p className="font-[Montserrat] font-400 text-sm text-[#6E7781] leading-relaxed">{area.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Closing */}
          <div className="border-l-4 pl-5 py-1" style={{ borderColor: modal.color }}>
            <p className="font-[Montserrat] font-600 text-base text-[#0D2B4D] leading-relaxed">{modal.closing}</p>
          </div>

          {/* Close button */}
          <div className="flex justify-end pt-2 pb-2">
            <button onClick={onClose}
              className="font-[Montserrat] font-600 text-sm text-white px-6 py-3 rounded-xl transition-colors"
              style={{ backgroundColor: modal.color }}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 03 Three Priorities ──────────────────────────────────────────────────────
function Priorities() {
  const [openModal, setOpenModal] = useState<number | null>(null);

  const cards = [
    {
      number: "01",
      color: "#6BAA5A",
      heading: "Plan for Growth",
      short: "Build for the community we're becoming.",
      support: "As Collingwood grows, we have an opportunity to plan roads, housing, water, recreation and community infrastructure together — supporting a vibrant, connected and sustainable community.",
      modalIndex: 0,
    },
    {
      number: "02",
      color: "#0D2B4D",
      heading: "Keep Collingwood Affordable",
      short: "Make every tax dollar count.",
      support: "Keep taxes reasonable, spend carefully and grow the commercial tax base so businesses and homeowners share in supporting Collingwood's future.",
      modalIndex: 1,
    },
    {
      number: "03",
      color: "#5B9BD5",
      heading: "Invest in Our Community",
      short: "Build the Collingwood we want to live in.",
      support: "Move forward with the recreation, trails, public spaces and amenities that make Collingwood a great place to live.",
      modalIndex: 2,
    },
  ];

  return (
    <>
      {openModal !== null && (
        <PriorityModal modal={priorityModals[openModal]} onClose={() => setOpenModal(null)} />
      )}
      <section id="priorities" className="pt-28 lg:pt-36 pb-20 lg:pb-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-10">
            <SectionAccent />
            <p className="font-[Montserrat] font-700 text-sm tracking-[0.2em] text-[#6BAA5A] uppercase mb-3">What I Stand For</p>
            <h2 className="font-[Montserrat] font-700 text-[2rem] lg:text-[2.75rem] text-[#081C33] leading-tight">
              Three Priorities for Collingwood
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cards.map(card => (
              <div key={card.number}
                className="group flex flex-col rounded-2xl border border-border p-8 bg-white hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
                <div className="w-10 h-1 rounded-full mb-5" style={{ backgroundColor: card.color }} />
                <span className="font-[Montserrat] font-700 text-[3.5rem] leading-none block mb-3"
                  style={{ color: card.color }}>{card.number}</span>
                <h3 className="font-[Montserrat] font-700 text-xl text-[#0D2B4D] mb-2 leading-snug">{card.heading}</h3>
                <p className="font-[Montserrat] font-600 text-base text-[#263746] mb-3">{card.short}</p>
                <p className="font-[Montserrat] font-400 text-sm text-[#6E7781] leading-relaxed mb-5 flex-1">{card.support}</p>
                <button onClick={() => setOpenModal(card.modalIndex)}
                  className="flex items-center gap-1.5 w-fit">
                  <span className="font-[Montserrat] font-600 text-sm transition-colors" style={{ color: card.color }}>
                    Learn more
                  </span>
                  <ChevronRight size={14} style={{ color: card.color }} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ─── 04 Why I'm Running ───────────────────────────────────────────────────────
function WhyRunning() {
  return (
    <section className="pt-28 lg:pt-36 pb-20 lg:pb-24 bg-[#EEF3F5]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-12">
          <SectionAccent />
          <p className="font-[Montserrat] font-700 text-sm tracking-[0.2em] text-[#6BAA5A] uppercase mb-3">Why I&apos;m Running</p>
          <h2 className="font-[Montserrat] font-700 text-[2rem] lg:text-[2.75rem] text-[#081C33] leading-tight">
            A practical voice for Collingwood&apos;s future.
          </h2>
        </div>
        <div className="grid lg:grid-cols-[7fr_5fr] gap-10 lg:gap-16 items-start">
          <div>
            <div className="space-y-5 font-[Montserrat] font-400 text-lg text-[#263746] leading-relaxed">
              <p>My family and I chose Collingwood because of the quality of life here — the waterfront, trails, recreation, downtown and sense of community.</p>
              <p>I want to help make sure those qualities remain strong as Collingwood grows.</p>
              <p>My experience in business taught me to understand the numbers, ask questions and look for opportunities. On Council, I bring that same practical approach to decisions — while remembering that municipal government is ultimately about the people who live here.</p>
            </div>
            <a href="#about" className="inline-flex items-center gap-1.5 font-[Montserrat] font-600 text-sm text-[#6BAA5A] hover:text-[#5a9549] mt-8 transition-colors uppercase tracking-widest">
              More About Ian <ArrowRight size={14} />
            </a>
          </div>

          <div className="bg-[#0D2B4D] rounded-2xl p-10 lg:p-12 relative overflow-hidden">
            <div className="absolute -top-4 -right-4 opacity-15">
              <CampaignMotif className="w-56" />
            </div>
            <div className="w-8 h-1 bg-[#6BAA5A] rounded-full mb-8" />
            <blockquote>
              <p className="font-[Montserrat] font-700 text-2xl lg:text-[1.75rem] text-white leading-snug">
                &ldquo;We can welcome new opportunities without losing what makes Collingwood special.&rdquo;
              </p>
            </blockquote>
            <p className="font-[Montserrat] font-600 text-[#6BAA5A] text-sm mt-6">— Ian MacCulloch</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 05 Making Growth Work ────────────────────────────────────────────────────
function GrowthSection() {
  const steps = [
    { label: "PLANNING FOR GROWTH", desc: "Coordinate infrastructure, services and neighbourhoods to support a growing, connected community." },
    { label: "GROWTH", desc: "New people, homes, businesses create opportunity." },
    { label: "BETTER COMMUNITY", desc: "More opportunity, better services and a stronger quality of life." },
  ];
  return (
    <section className="pt-28 lg:pt-36 pb-20 lg:pb-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <SectionAccent />
          <p className="font-[Montserrat] font-700 text-sm tracking-[0.2em] text-[#6BAA5A] uppercase mb-4">Growth &amp; Planning</p>
          <h2 className="font-[Montserrat] font-700 text-[2rem] lg:text-[2.75rem] text-[#081C33] leading-tight mb-6">
            Making Growth Work for Collingwood
          </h2>
          <div className="space-y-4 font-[Montserrat] font-400 text-lg text-[#263746] leading-relaxed">
            <p>Collingwood is going to grow. The question is how we ensure that everyone benefits from growth.</p>
            <p>More homes and residents also mean more pressure on roads, water, recreation and municipal services. We want growth that helps pay for better infrastructure, attracts businesses and jobs, and strengthens the community we already have.</p>
          </div>
        </div>
        <div className="border-l-4 border-[#6BAA5A] pl-6 mb-12">
          <p className="font-[Montserrat] font-700 text-xl lg:text-2xl text-[#0D2B4D] leading-snug">
            Growth should help build a stronger Collingwood and create lasting benefits for the whole community.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row items-stretch gap-4">
          {steps.map((step, i) => (
            <Fragment key={step.label}>
              <div className="flex-1 bg-[#EEF3F5] rounded-2xl p-8 flex flex-col gap-3">
                <span className="font-[Montserrat] font-700 text-base tracking-[0.15em] text-[#6BAA5A] uppercase">{step.label}</span>
                <p className="font-[Montserrat] font-400 text-base text-[#263746] leading-relaxed">{step.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="flex items-center justify-center text-[#6BAA5A] flex-shrink-0">
                  <ChevronRight size={28} className="hidden lg:block" />
                  <ChevronRight size={24} className="lg:hidden rotate-90" />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// CAMPAIGN UPDATES — add new posts here
// Copy a block and paste it at the top of the array.
// date format: "Month D, YYYY"
// ─────────────────────────────────────────────
const posts = [
  {
    id: 2,
    date: "August 27, 2026",
    tag: "Campaign",
    title: "Priority 1: Planning for Growth",
    excerpt: "Collingwood is growing. By planning infrastructure, housing, transportation and community amenities together, we can make that growth work for the community we are becoming.",
    body: `## Three Priorities for Collingwood

## Priority 01 — Plan for Growth

Build for the community we're becoming.

As Collingwood grows, we have an opportunity to plan roads, housing, water, recreation and community infrastructure together — supporting a vibrant, connected and sustainable community.

## Priority 02 — Keep Collingwood Affordable

Make every tax dollar count.

Keep taxes reasonable, spend carefully and grow the commercial tax base so businesses and homeowners share in supporting Collingwood's future.

## Priority 03 — Invest in Our Community

Make careful, strategic investments that shape Collingwood's future.

Move forward with the recreation, trails, public spaces and amenities that make Collingwood a great place to live.

## Today we're going to expand on Priority 01 — Plan for Growth

Collingwood is going to grow. The question is how we ensure that growth strengthens the community we already have while creating new opportunities for the people who will call Collingwood home in the future.

Growth needs to be coordinated with infrastructure, transportation, municipal services and community amenities. Planning ahead gives us the opportunity to shape growth rather than simply respond to it.

## Areas of Focus

## Infrastructure That Keeps Pace

Roads, water, wastewater and other municipal infrastructure need to be planned alongside new development so our community has the capacity it needs as Collingwood grows.

## More Housing Choices

We need to enable a full range of housing options for young people, families, workers and older residents who want to remain in Collingwood as their needs change.

## Transportation and Connectivity

Growth should support a transportation network that works for drivers, pedestrians and cyclists, with better connections between neighbourhoods, employment areas, recreation and downtown.

## Complete Neighbourhoods

New neighbourhoods should be planned as communities, with convenient access to parks, trails, services, recreation and everyday needs.

## Long-Term Planning

Infrastructure and community investments should be planned with Collingwood's future in mind, so we are ready for the opportunities and needs that come with growth over the next 10, 20 and 30 years.

By planning ahead, we can make growth work for Collingwood — building the infrastructure, neighbourhoods and services our community will need while protecting the qualities that make Collingwood a great place to live.`,
  },
  {
    id: 1,
    date: "August 6, 2026",
    tag: "Campaign",
    title: "Welcome to the Campaign",
    excerpt: "I'm excited to officially launch my campaign for Collingwood Council. This site is where you'll find updates, my vision for our community, and ways to get involved.",
    body: `I've lived in Collingwood long enough to appreciate what makes this community exceptional — our people, our waterfront, our historic downtown, and the entrepreneurial spirit that runs through everything we do.

Running for Council is a natural extension of my commitment to this town. I believe Collingwood deserves practical, transparent, fact-based leadership at the council table — and that's exactly what I intend to bring.

Over the coming weeks I'll be sharing more about my vision, attending community events, and listening to residents. I hope you'll follow along, share this site with your neighbours, and sign up for updates below.

Together we can build new opportunities on the strong foundations Collingwood already has.

— Ian`,
  },
];
// ─────────────────────────────────────────────

// ─── 07 Latest News (homepage preview) ───────────────────────────────────────
// ─── News post modal ──────────────────────────────────────────────────────────
function NewsModal({ post, onClose }: { post: typeof posts[0]; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-8">
      <div className="absolute inset-0 bg-black/65 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-white rounded-t-2xl px-8 pt-8 pb-6 border-b border-border z-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-[Montserrat] font-600 text-xs text-white bg-[#6BAA5A] px-2.5 py-1 rounded-full">{post.tag}</span>
                <span className="font-[Montserrat] font-400 text-xs text-[#6E7781]">{post.date}</span>
              </div>
              <h2 className="font-[Montserrat] font-700 text-xl lg:text-2xl text-[#081C33] leading-snug pr-4">{post.title}</h2>
            </div>
            <button onClick={onClose}
              className="flex-shrink-0 w-9 h-9 rounded-full border border-border flex items-center justify-center text-[#6E7781] hover:text-[#0D2B4D] hover:border-[#0D2B4D] transition-colors mt-1">
              <X size={18} />
            </button>
          </div>
        </div>
        {/* Body */}
        <div className="px-8 py-8 flex flex-col gap-4">
          {post.body.split("\n\n").map((para, i) => {
            const isHeading = para.startsWith("## ");
            const text = isHeading ? para.slice(3) : para;
            return isHeading
              ? <p key={i} className="font-[Montserrat] font-700 text-lg text-[#0D2B4D] mt-4 mb-1 pl-3 border-l-4 border-[#6BAA5A]">{text}</p>
              : <p key={i} className="font-[Montserrat] font-400 text-base text-[#263746] leading-relaxed">{para}</p>;
          })}
          <div className="flex justify-end pt-4">
            <button onClick={onClose}
              className="font-[Montserrat] font-600 text-sm text-white bg-[#6BAA5A] hover:bg-[#5a9549] px-6 py-3 rounded-xl transition-colors">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function LatestNews() {
  const [openPost, setOpenPost] = useState<typeof posts[0] | null>(null);
  const preview = posts.slice(0, 3);
  return (
    <>
      {openPost && <NewsModal post={openPost} onClose={() => setOpenPost(null)} />}
      <section id="updates" className="pt-28 lg:pt-36 pb-20 lg:pb-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-10">
            <SectionAccent />
            <p className="font-[Montserrat] font-700 text-sm tracking-[0.2em] text-[#6BAA5A] uppercase mb-3">From the Campaign</p>
            <h2 className="font-[Montserrat] font-700 text-[2rem] lg:text-[2.75rem] text-[#081C33]">Latest News</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {preview.map(post => (
              <article key={post.id}
                className="group border border-border rounded-2xl overflow-hidden hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 flex flex-col bg-[#F4F7F8] cursor-pointer"
                onClick={() => setOpenPost(post)}>
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="font-[Montserrat] font-600 text-xs text-white bg-[#6BAA5A] px-2.5 py-0.5 rounded-full">{post.tag}</span>
                    <span className="font-[Montserrat] font-400 text-xs text-[#6E7781]">{post.date}</span>
                  </div>
                  <h3 className="font-[Montserrat] font-700 text-lg text-[#0D2B4D] leading-snug">{post.title}</h3>
                  <p className="font-[Montserrat] font-400 text-sm text-[#6E7781] leading-relaxed flex-1">{post.excerpt}</p>
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="font-[Montserrat] font-600 text-sm text-[#6BAA5A]">Read more</span>
                    <ChevronRight size={14} className="text-[#6BAA5A] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ─── Mailchimp constants ──────────────────────────────────────────────────────
const MC_ACTION = "https://canadianboatvalues.us10.list-manage.com/subscribe/post-json";
const MC_U = "b29d359c5a2a4b133476d8e4e";
const MC_ID = "7ea6dfa577";
const MC_FID = "001f44e4f0";
const MC_HONEYPOT = "b_b29d359c5a2a4b133476d8e4e_7ea6dfa577";

// ─── Detail sections (anchored, accessible via nav) ───────────────────────────

function About() {
  return (
    <section id="about" className="pt-28 lg:pt-36 pb-24 bg-[#F4F7F8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-10">
          <SectionAccent />
          <p className="font-[Montserrat] font-700 text-sm tracking-[0.2em] text-[#6BAA5A] uppercase">About Ian</p>
        </div>
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-16 items-start">
          {/* Photo column */}
          <div className="relative lg:sticky lg:top-28">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[#EEF3F5]">
              <img src={IanPhoto} alt="Ian MacCulloch at the Collingwood waterfront" className="w-full h-full object-cover object-top" />
            </div>
            <div className="mt-4 bg-[#0D2B4D] rounded-2xl p-5">
              <CampaignMotif className="w-28 mb-3 opacity-80" />
              <p className="font-[Montserrat] font-700 text-sm text-white leading-tight">
                A practical voice for Collingwood&apos;s future
              </p>
            </div>
          </div>
          {/* Text column */}
          <div className="space-y-10">
            <div>
              <h2 className="font-[Montserrat] font-700 text-[2rem] lg:text-[2.5rem] text-[#081C33] leading-tight mb-6">
                Collingwood is home.
              </h2>
              <div className="space-y-4 font-[Montserrat] font-400 text-[#263746] text-base leading-relaxed">
                <p>My family and I moved to Collingwood in 2009, when our three children were still young. We had always been drawn to this community — the small-town feel, the outdoors and the opportunity to spend more of our lives doing the things we enjoyed together: skiing, hiking, being on the water and simply being outside.</p>
                <p>It turned out to be a very good decision.</p>
                <p>Over the years, Collingwood has become much more than the place we chose to live. It&apos;s where we raised our family, built friendships, became involved in our neighbourhood and put down roots.</p>
                <p>I&apos;ve always been someone who likes to get involved when I think I can be useful. That has included working on trails and neighbourhood issues, running a small business here in Collingwood and, more recently, serving on Town Council.</p>
                <p>One of the things I&apos;ve appreciated most since joining Council is discovering just how many people quietly contribute their time to making Collingwood work. Our community benefits enormously from volunteers — in sports, arts and culture, trails, service organizations, events and countless other areas. That willingness to contribute is a big part of what makes Collingwood special.</p>
              </div>
            </div>
            <div className="border-t border-border pt-10">
              <h2 className="font-[Montserrat] font-700 text-3xl lg:text-[2.25rem] text-[#0D2B4D] leading-tight mb-6">
                A practical approach
              </h2>
              <div className="space-y-4 font-[Montserrat] font-400 text-[#263746] text-base leading-relaxed">
                <p>I would describe myself as practical, curious and thoughtful.</p>
                <p>I like to ask questions. I want to understand an issue before reaching a conclusion, and I&apos;m comfortable changing my view when the facts point in a different direction. I don&apos;t believe complicated issues are usually solved by slogans or quick answers.</p>
                <p>My professional background has certainly shaped that approach. I spent many years working with research, real estate, numbers and business decisions, and today I operate my own small business in Collingwood. But I see that experience as a tool — not as the reason I&apos;m involved in municipal government.</p>
                <p>For me, Council is about people and community.</p>
                <p>It&apos;s about making thoughtful choices today while looking ahead to the Collingwood our children and grandchildren will inherit. It&apos;s about welcoming new people and new opportunities while protecting the qualities that made people want to live here in the first place.</p>
                <p>Collingwood will continue to change and grow. I believe we can approach that future with optimism — planning for growth, creating opportunity and investing in the things that contribute to a strong, connected and livable community.</p>
                <p className="font-[Montserrat] font-600 text-[#0D2B4D]">That&apos;s why I&apos;m asking for the opportunity to continue serving on Collingwood Council.</p>
              </div>
            </div>
            <div className="border-t border-border pt-8 grid grid-cols-3 gap-6">
              {[
                { label: "Approach", value: "Fact-based, practical decisions" },
                { label: "Focus", value: "Collingwood's long-term interests" },
                { label: "Values", value: "Community before politics" },
              ].map(item => (
                <div key={item.label} className="border-t-2 border-[#6BAA5A] pt-3">
                  <div className="font-[Montserrat] font-700 text-[#6E7781] text-sm uppercase tracking-widest mb-1">{item.label}</div>
                  <div className="font-[Montserrat] font-700 text-[#0D2B4D] text-base">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}





const inputCls = "w-full bg-[#F4F7F8] border border-border rounded-xl px-4 py-3 text-[#0D2B4D] font-[Montserrat] font-400 placeholder:text-[#6E7781] focus:outline-none focus:ring-2 focus:ring-[#5B9BD5] focus:border-transparent transition";
const labelCls = "block font-[Montserrat] font-600 text-sm text-[#0D2B4D] mb-1.5";

function GetInvolved() {
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [email, setEmail] = useState("");
  const [street, setStreet] = useState("");
  const [comments, setComments] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [donateSelected, setDonateSelected] = useState(20);
  const [donateCustom, setDonateCustom] = useState("");
  const donateAmounts = [10, 20, 50, 100];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !fname) return;
    setLoading(true);
    setError("");
    const cbName = `_mc_cb_${Date.now()}`;
    (window as any)[cbName] = (data: { result: string; msg: string }) => {
      setLoading(false);
      if (data.result === "success") { setSubmitted(true); }
      else { setError(data.msg.replace(/<[^>]+>/g, "")); }
      delete (window as any)[cbName];
      document.getElementById(cbName)?.remove();
    };
    const params = new URLSearchParams();
    params.append("u", MC_U); params.append("id", MC_ID); params.append("f_id", MC_FID);
    params.append("EMAIL", email); params.append("FNAME", fname); params.append("LNAME", lname);
    params.append("MMERGE3", street); params.append("MMERGE5", comments);
    params.append(MC_HONEYPOT, ""); params.append("c", cbName);
    const script = document.createElement("script");
    script.id = cbName;
    script.src = `${MC_ACTION}?${params.toString()}`;
    document.body.appendChild(script);
  };

  return (
    <section id="get-involved" className="pt-28 lg:pt-36 pb-24 bg-[#EEF3F5]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-10">
          <SectionAccent />
          <p className="font-[Montserrat] font-700 text-sm tracking-[0.2em] text-[#6BAA5A] uppercase">Get Involved</p>
        </div>
        <div className="grid lg:grid-cols-[3fr_2fr] gap-10 lg:gap-12 items-start">

          {/* Left — Sign Up */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
            <div className="mb-6">
              <p className="font-[Montserrat] font-700 text-xs tracking-[0.2em] text-[#6BAA5A] uppercase mb-3">Get Involved</p>
              <h2 className="font-[Montserrat] font-700 text-[2rem] lg:text-[2.2rem] text-[#081C33] leading-tight mb-3">Join the campaign.</h2>
              <p className="font-[Montserrat] font-400 text-[#6E7781] text-base leading-relaxed mb-4">
                Sign up to receive campaign updates, event invites, and ways to get involved in building opportunity for Collingwood.
              </p>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-[#6BAA5A] flex-shrink-0" />
                <span className="font-[Montserrat] font-400 text-sm text-[#0D2B4D]">No spam — just Collingwood campaign news.</span>
              </div>
            </div>
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-[#6BAA5A]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ChevronRight size={28} className="text-[#6BAA5A]" />
                </div>
                <h3 className="font-[Montserrat] font-700 text-xl text-[#0D2B4D] mb-2">You&apos;re in!</h3>
                <p className="font-[Montserrat] font-400 text-[#6E7781]">Thanks for joining the campaign. We&apos;ll be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>First name <span className="text-[#6BAA5A]">*</span></label>
                    <input type="text" value={fname} onChange={e => setFname(e.target.value)} placeholder="Jane" required className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Last name</label>
                    <input type="text" value={lname} onChange={e => setLname(e.target.value)} placeholder="Smith" className={inputCls} />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Email address <span className="text-[#6BAA5A]">*</span></label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="jane@example.com" required className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Street name (optional)</label>
                  <input type="text" value={street} onChange={e => setStreet(e.target.value)} placeholder="Maple Street" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Comments or Interests</label>
                  <input type="text" value={comments} onChange={e => setComments(e.target.value)} placeholder="Request a Lawn Sign, Volunteer, ask a question…" className={inputCls} />
                </div>
                {error && <p className="font-[Montserrat] font-400 text-sm text-red-600 bg-red-50 rounded-lg px-4 py-2">{error}</p>}
                <button type="submit" disabled={loading}
                  className="w-full bg-[#6BAA5A] hover:bg-[#5a9549] disabled:opacity-60 text-white font-[Montserrat] font-600 py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 text-base">
                  {loading ? "Signing up…" : "Sign up for updates"} {!loading && <ArrowRight size={18} />}
                </button>
                <p className="font-[Montserrat] font-400 text-xs text-[#6E7781] text-center">You can unsubscribe at any time.</p>
              </form>
            )}
          </div>

          {/* Right — Support the Campaign */}
          <div className="bg-[#0D2B4D] rounded-2xl p-8 flex flex-col gap-6">
            <div>
              <p className="font-[Montserrat] font-700 text-xs tracking-[0.2em] text-[#6BAA5A] uppercase mb-3">Support the Campaign</p>
              <h2 className="font-[Montserrat] font-700 text-3xl text-white leading-tight mb-3">
                Invest in Collingwood&apos;s future.
              </h2>
              <p className="font-[Montserrat] font-400 text-white/70 text-base leading-relaxed">
                Your contribution helps Ian get his message out and build a stronger Collingwood — one practical decision at a time.
              </p>
            </div>
            <div>
              <p className="font-[Montserrat] font-600 text-sm text-white/60 mb-3">Select a donation amount</p>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {donateAmounts.map(a => (
                  <button key={a} onClick={() => { setDonateSelected(a); setDonateCustom(""); }}
                    className={`py-3 rounded-xl font-[Montserrat] font-600 text-base transition-all ${
                      donateSelected === a && !donateCustom ? "bg-[#6BAA5A] text-white shadow-lg" : "bg-white/10 text-white hover:bg-white/20 border border-white/20"
                    }`}>
                    ${a}
                  </button>
                ))}
              </div>
              <div className="relative mb-4">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 font-[Montserrat] font-600">$</span>
                <input type="number" value={donateCustom}
                  onChange={e => { setDonateCustom(e.target.value); setDonateSelected(0); }}
                  placeholder="Other amount"
                  className="w-full bg-white/10 border border-white/20 rounded-xl pl-8 pr-4 py-3 text-white font-[Montserrat] font-400 placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#5B9BD5] focus:border-transparent transition"
                />
              </div>
              <a href="https://donate.stripe.com/7sYeVfezu30Ncxo3Eeffy00" target="_blank" rel="noopener noreferrer"
                className="w-full bg-[#6BAA5A] hover:bg-[#5a9549] text-white font-[Montserrat] font-600 py-3.5 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 text-base">
                Donate ${donateCustom || donateSelected} via Stripe <ArrowRight size={18} />
              </a>
            </div>
            <p className="font-[Montserrat] font-400 text-white/40 text-xs">
              Secure payment processed by Stripe. Donations are subject to municipal election campaign finance rules. The maximum allowable contribution is <span className="text-white/60 font-600">$1,200</span>.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}


// ─── 09 Footer (multi-column) ─────────────────────────────────────────────────
function Footer({ onContactOpen }: { onContactOpen: () => void }) {
  return (
    <footer className="bg-[#081C33] pt-14 pb-8 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex flex-col leading-none mb-3">
              <span className="font-[Montserrat] font-700 text-xl tracking-widest text-white uppercase">IAN</span>
              <span className="font-[Montserrat] font-700 text-2xl text-white">MacCulloch</span>
            </div>
            <p className="font-[Montserrat] font-600 text-sm text-[#6BAA5A] mb-5">for Collingwood Council</p>
            <CampaignMotif className="w-32 opacity-50" />
          </div>
          <div>
            <p className="font-[Montserrat] font-700 text-xs tracking-[0.2em] text-white/40 uppercase mb-4">Quick Links</p>
            <div className="flex flex-col gap-3">
              {[["Priorities", "#priorities"], ["About Ian", "#about"], ["Latest News", "#updates"]].map(([label, href]) => (
                <a key={label} href={href} className="font-[Montserrat] font-400 text-sm text-white hover:text-[#6BAA5A] transition-colors">{label}</a>
              ))}
            </div>
          </div>
          <div>
            <p className="font-[Montserrat] font-700 text-xs tracking-[0.2em] text-white/40 uppercase mb-4">Get Involved</p>
            <div className="flex flex-col gap-3">
              {[["Sign Up for Updates", "#get-involved"], ["Volunteer", "#get-involved"]].map(([label, href]) => (
                <a key={label} href={href} className="font-[Montserrat] font-400 text-sm text-white hover:text-[#6BAA5A] transition-colors">{label}</a>
              ))}
            </div>
          </div>
          <div>
            <p className="font-[Montserrat] font-700 text-xs tracking-[0.2em] text-white/40 uppercase mb-4">Contact</p>
            <button onClick={onContactOpen} className="font-[Montserrat] font-400 text-sm text-white/60 hover:text-white transition-colors text-left">
              Send Ian a Message
            </button>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-[Montserrat] font-400 text-white/30 text-xs">Authorized by the Ian MacCulloch Campaign</p>
          <p className="font-[Montserrat] font-400 text-white/20 text-xs">© {new Date().getFullYear()} Ian MacCulloch. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  return (
    <div className="min-h-screen font-[Montserrat] font-400">
      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
      <Nav onContactOpen={() => setContactOpen(true)} />

      {/* ── Homepage sections ── */}
      <Hero />
      <Priorities />
      <WhyRunning />
      <GrowthSection />
      <About />
      <LatestNews />
      <GetInvolved />

      <Footer onContactOpen={() => setContactOpen(true)} />
    </div>
  );
}
