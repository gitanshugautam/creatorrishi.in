import { useEffect, useState } from 'react'

const PHONE = '917876343927'
const WA = `https://wa.me/${PHONE}`
const IG_BIZ = 'https://www.instagram.com/creatorrishi.in'
const IG_ME = 'https://www.instagram.com/gitanshugautam05'
const C = ['#ff8a1f', '#3b82f6', '#22c55e', '#ffd23f', '#ff4d4d']

const IconWA = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.7 7.1L4 20l.9-4.2A8 8 0 1 1 20 12Z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-1.8-.9-.8.8a4 4 0 0 1-1.8-1.8l.8-.8L10.1 8.5 9 9.5Z"/></svg>
)
const IconIG = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
)
const Tick = ({ c }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>
)

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.rv').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Glass({ className = '', children, color, ...rest }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return <div onPointerMove={move} style={color ? { '--c': color } : undefined} className={`glass ${className}`} {...rest}>{children}</div>
}

const Section = ({ id, num, label, title, sub, color, children }) => (
  <section id={id} className="mx-auto max-w-6xl px-5 py-20">
    <div className="rv mb-10 grid gap-3 md:grid-cols-[180px_1fr] md:gap-10">
      <p className="text-sm font-semibold" style={{ color }}>{num} <span className="mx-1 text-white/30">/</span> {label}</p>
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {sub && <p className="mt-3 leading-relaxed text-mute">{sub}</p>}
      </div>
    </div>
    {children}
  </section>
)

function Nav() {
  const links = [['Services', '#services'], ['Process', '#process'], ['Work', '#work'], ['Resume', '#resume'], ['Contact', '#contact']]
  return (
    <header className="fixed inset-x-3 top-3 z-50">
      <Glass className="mx-auto flex max-w-5xl items-center justify-between !rounded-full px-5 py-2.5">
        <a href="#top" className="font-display text-lg font-extrabold tracking-tight">Rishi</a>
        <nav className="hidden gap-7 text-sm text-mute md:flex">
          {links.map(([t, h]) => <a key={h} href={h} className="transition-colors hover:text-ink">{t}</a>)}
        </nav>
        <a href={WA} target="_blank" rel="noreferrer" className="btn btn-main !px-4 !py-2"><IconWA /> Hire me</a>
      </Glass>
    </header>
  )
}

function Hero() {
  const points = ['Website and ads from one person, no middlemen', 'Mobile-first design that loads fast', 'Direct chat on WhatsApp, quick replies']
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-36 md:grid-cols-[1.2fr_1fr] md:pt-44">
      <div>
        <h1 className="rv font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          Websites and Meta ads that bring <span style={{ color: C[3] }}>customers</span> <span style={{ color: C[0] }}>to you.</span>
        </h1>
        <p className="rv mt-5 max-w-lg leading-relaxed text-mute">
          Hi, I&rsquo;m Rishi, a freelance web developer and Meta ads specialist. I build fast, good-looking websites at honest prices and run the ads that get people to your door.
        </p>
        <div className="rv mt-8 flex flex-wrap gap-3">
          <a href={WA} target="_blank" rel="noreferrer" className="btn btn-main"><IconWA /> Chat on WhatsApp</a>
          <a href="#work" className="btn btn-ghost">See my work</a>
        </div>
      </div>
      <Glass color={C[0]} className="rv p-7">
        <p className="flex items-center gap-2 text-sm font-semibold"><i className="pulse-dot inline-block h-2.5 w-2.5 rounded-full bg-green-400" /> Open for new projects</p>
        <ul className="mt-5 space-y-3.5">
          {points.map((p, i) => <li key={p} className="flex items-start gap-3 text-sm leading-relaxed text-ink/90"><span className="mt-0.5"><Tick c={[C[2], C[1], C[3]][i]} /></span>{p}</li>)}
        </ul>
        <a href={WA} target="_blank" rel="noreferrer" className="btn btn-ghost mt-6 w-full">Get a free quote</a>
      </Glass>
    </section>
  )
}

const services = [
  ['Websites', 'Business sites, portfolios and landing pages that load fast and look right on every phone.'],
  ['Meta ads', 'Facebook and Instagram campaigns set up, tracked and tuned so your budget reaches people who actually buy.'],
  ['Promo reels', 'Short videos with music and clean design that make people stop scrolling and message you.'],
  ['Booking and admin systems', 'Ticket booking, car booking and admin dashboards, so you can sell and manage online.'],
]
function Services() {
  return (
    <Section id="services" num="01" label="Services" color={C[0]} title="What I can do for your business" sub="Pick one service or take the full set. Pricing stays simple and fair.">
      <Glass className="rv divide-y divide-white/10">
        {services.map(([t, d], i) => (
          <div key={t} className="grid items-start gap-2 px-6 py-6 transition-colors hover:bg-white/[.04] md:grid-cols-[60px_1fr_1.4fr] md:gap-6 md:px-8">
            <span className="font-display text-xl font-bold" style={{ color: C[i] }}>0{i + 1}</span>
            <h3 className="font-display text-xl font-bold">{t}</h3>
            <p className="leading-relaxed text-mute">{d}</p>
          </div>
        ))}
      </Glass>
    </Section>
  )
}

const steps = [
  ['Talk', 'Tell me about your business and goal on WhatsApp. I suggest what you actually need.'],
  ['Build', 'I design and build your site or campaign and share progress so you can give feedback.'],
  ['Launch and grow', 'We go live on your domain, then I run ads and improve based on real results.'],
]
function Process() {
  return (
    <Section id="process" num="02" label="Process" color={C[1]} title="Simple, in three steps">
      <div className="grid gap-5 md:grid-cols-3">
        {steps.map(([t, d], i) => (
          <Glass key={t} color={[C[1], C[2], C[4]][i]} className="rv p-7">
            <p className="font-display text-5xl font-extrabold" style={{ color: [C[1], C[2], C[4]][i] }}>0{i + 1}</p>
            <h3 className="mt-2 font-display text-xl font-bold">{t}</h3>
            <p className="mt-2 leading-relaxed text-mute">{d}</p>
          </Glass>
        ))}
      </div>
    </Section>
  )
}

const work = [
  ['BlueSky Escapes', 'Tour packages and cab booking website showing the owner\u2019s own fleet, with enquiries and a clean mobile layout.', ['React', 'Tailwind'], 'https://bluesky-escapes.vercel.app', '/work-bluesky.jpg', C[1]],
  ['The S Cafe', 'Online ticket booking for New Year live nights with PDF tickets, payment proof upload and an admin panel for sales and seats.', ['React', 'Supabase'], 'https://thescafe.vercel.app', '/work-cafe.jpg', C[0]],
]

function Shot({ url, local, alt, color }) {
  const shots = [local, `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1000&h=640`]
  const [i, setI] = useState(0)
  return (
    <div className="mb-5 h-44 overflow-hidden rounded-xl border border-white/10" style={{ background: `linear-gradient(135deg, ${color}66, transparent)` }}>
      {i < shots.length && <img src={shots[i]} alt={alt} loading="lazy" onError={() => setI(i + 1)} className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />}
    </div>
  )
}

function Work() {
  return (
    <Section id="work" num="03" label="Work" color={C[2]} title="Recent projects" sub="Real client work, built end to end.">
      <div className="grid gap-5 md:grid-cols-2">
        {work.map(([t, d, tags, url, local, col]) => (
          <Glass key={t} color={col} className="group rv p-7">
            <Shot url={url} local={local} alt={`${t} website preview`} color={col} />
            <h3 className="font-display text-xl font-bold">{t}</h3>
            <p className="mt-2 leading-relaxed text-mute">{d}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">{tags.map((x) => <span key={x} className="rounded-full border border-white/15 px-3 py-1 text-xs text-mute">{x}</span>)}</div>
              <a href={url} target="_blank" rel="noreferrer" className="text-sm font-semibold hover:underline" style={{ color: col }}>Visit live site &#8599;</a>
            </div>
          </Glass>
        ))}
      </div>
    </Section>
  )
}

const skills = ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'Supabase', 'Responsive design', 'Meta Ads Manager', 'Ad creatives', 'Promo reels']
function Resume() {
  return (
    <Section id="resume" num="04" label="Resume" color={C[3]} title="About me and skills">
      <Glass className="rv grid gap-8 p-8 md:grid-cols-[1.2fr_1fr] md:p-10">
        <div>
          <p className="leading-relaxed text-mute">I design, build and promote websites for small businesses. I work directly with owners, so you talk to the person who does the work and changes happen fast.</p>
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn btn-main mt-7">Download resume (PDF)</a>
        </div>
        <div>
          <h3 className="mb-3 font-display text-lg font-bold">Skills</h3>
          <ul className="flex flex-wrap gap-2">
            {skills.map((s, i) => <li key={s} className="rounded-full bg-white/5 px-3.5 py-1.5 text-sm" style={{ border: `1px solid ${C[i % 5]}88` }}>{s}</li>)}
          </ul>
        </div>
      </Glass>
    </Section>
  )
}

function Contact() {
  const [f, setF] = useState({ name: '', msg: '' })
  const send = (e) => {
    e.preventDefault()
    const text = `Hi Rishi, I'm ${f.name || 'a visitor'}. ${f.msg}`
    window.open(`${WA}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }
  const rows = [
    ['WhatsApp', '+91 78763 43927', WA, <IconWA key="w" />, C[2]],
    ['Business Instagram', '@creatorrishi.in', IG_BIZ, <IconIG key="b" />, C[4]],
    ['Personal Instagram', '@gitanshugautam05', IG_ME, <IconIG key="p" />, C[1]],
  ]
  return (
    <Section id="contact" num="05" label="Contact" color={C[4]} title="Let&rsquo;s build yours" sub="Tell me what you need. Your message opens in WhatsApp and I reply there.">
      <div className="grid gap-5 md:grid-cols-2">
        <Glass className="rv p-7">
          <form onSubmit={send} className="space-y-3">
            <input aria-label="Your name" placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
            <textarea aria-label="What do you need?" rows="5" required placeholder="What do you need? Website, ads, reels..." value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} />
            <button className="btn btn-main w-full" type="submit"><IconWA /> Send on WhatsApp</button>
          </form>
        </Glass>
        <Glass className="rv divide-y divide-white/10">
          {rows.map(([l, v, h, ic, c]) => (
            <a key={l} href={h} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 px-7 py-6 transition-colors hover:bg-white/[.04]">
              <span><span className="block text-sm text-mute">{l}</span><span className="mt-1 block font-display text-xl font-bold">{v}</span></span>
              <span style={{ color: c }}>{ic}</span>
            </a>
          ))}
        </Glass>
      </div>
    </Section>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <div className="aurora" aria-hidden="true"><div className="blob a" /><div className="blob b" /><div className="blob c" /><div className="blob d" /></div>
      <Nav />
      <main><Hero /><Services /><Process /><Work /><Resume /><Contact /></main>
      <footer className="px-5 pb-10 pt-6 text-center text-sm text-mute">&copy; {new Date().getFullYear()} Rishi. Websites, Meta ads and promo reels.</footer>
      <a href={WA} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="btn btn-main fixed bottom-5 right-5 z-50 !rounded-full !p-4 md:hidden"><IconWA /></a>
    </>
  )
}
