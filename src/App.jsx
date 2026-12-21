import { useEffect, useState } from 'react'

const PHONE = '917876343927'
const WA = `https://wa.me/${PHONE}`
const IG_BIZ = 'https://www.instagram.com/creatorrishi.in'
const IG_ME = 'https://www.instagram.com/gitanshugautam05'
const C = ['#3b82f6', '#22c55e', '#eab308', '#ef4444', '#06b6d4']

const IconWA = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
)
const IconIG = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
)
const Tick = ({ c }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>
)
const Sun = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
)
const Moon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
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

const Card = ({ className = '', color, children, ...rest }) => (
  <div style={color ? { '--c': color } : undefined} className={`card ${className}`} {...rest}>{children}</div>
)

const Section = ({ id, num, label, title, sub, color, children }) => (
  <section id={id} className="mx-auto max-w-6xl px-5 py-20">
    <div className="rv mb-10 grid gap-3 md:grid-cols-[180px_1fr] md:gap-10">
      <p className="text-sm font-semibold" style={{ color }}>{num} <span className="mx-1 text-mute/50">/</span> {label}</p>
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {sub && <p className="mt-3 leading-relaxed text-mute">{sub}</p>}
      </div>
    </div>
    {children}
  </section>
)

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme !== 'light')
  const toggle = () => {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch (e) { /* ignore */ }
    setDark(!dark)
  }
  return (
    <button onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 transition hover:bg-ink/10">
      {dark ? <Sun /> : <Moon />}
    </button>
  )
}

function Nav() {
  const links = [['Services', '#services'], ['Process', '#process'], ['Work', '#work'], ['Resume', '#resume'], ['Contact', '#contact']]
  return (
    <header className="fixed inset-x-3 top-3 z-50">
      <Card className="mx-auto flex max-w-5xl items-center justify-between !rounded-full px-5 py-2.5">
        <a href="#top" className="font-display text-lg font-extrabold tracking-tight">Rishi</a>
        <nav className="hidden gap-7 text-sm text-mute md:flex">
          {links.map(([t, h]) => <a key={h} href={h} className="transition-colors hover:text-ink">{t}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={WA} target="_blank" rel="noreferrer" className="btn btn-main !px-4 !py-2">Hire me</a>
        </div>
      </Card>
    </header>
  )
}

function Hero() {
  const points = ['Website and ads from one person, no middlemen', 'Mobile-first design that loads fast', 'Direct chat on WhatsApp, quick replies']
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-36 md:grid-cols-[1.2fr_1fr] md:pt-44">
      <div>
        <h1 className="rv font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          Websites and Meta ads that bring <span className="text-accent">customers to you.</span>
        </h1>
        <p className="rv mt-5 max-w-lg leading-relaxed text-mute">
          Hi, I&rsquo;m Rishi, a freelance web developer and Meta ads specialist. I build fast, good-looking websites at honest prices and run the ads that get people to your door.
        </p>
        <div className="rv mt-8 flex flex-wrap gap-3">
          <a href={WA} target="_blank" rel="noreferrer" className="btn btn-main">Chat on WhatsApp</a>
          <a href="#work" className="btn btn-ghost">See my work</a>
        </div>
      </div>
      <Card className="rv p-7">
        <p className="flex items-center gap-2 text-sm font-semibold"><i className="pulse-dot inline-block h-2.5 w-2.5 rounded-full bg-green-500" /> Open for new projects</p>
        <ul className="mt-5 space-y-3.5">
          {points.map((p, i) => <li key={p} className="flex items-start gap-3 text-sm leading-relaxed"><span className="mt-0.5"><Tick c={[C[1], C[0], C[2]][i]} /></span>{p}</li>)}
        </ul>
        <a href={WA} target="_blank" rel="noreferrer" className="btn btn-ghost mt-6 w-full">Get a free quote</a>
      </Card>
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
      <Card className="rv divide-y divide-ink/10">
        {services.map(([t, d], i) => (
          <div key={t} className="grid items-start gap-2 px-6 py-6 transition-colors hover:bg-ink/[.04] md:grid-cols-[60px_1fr_1.4fr] md:gap-6 md:px-8">
            <span className="font-display text-xl font-bold" style={{ color: C[i] }}>0{i + 1}</span>
            <h3 className="font-display text-xl font-bold">{t}</h3>
            <p className="leading-relaxed text-mute">{d}</p>
          </div>
        ))}
      </Card>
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
          <Card key={t} color={C[i]} className="lift rv p-7">
            <p className="font-display text-5xl font-extrabold" style={{ color: C[i] }}>0{i + 1}</p>
            <h3 className="mt-2 font-display text-xl font-bold">{t}</h3>
            <p className="mt-2 leading-relaxed text-mute">{d}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}

const work = [
  ['BlueSky Escapes', 'Tour packages and cab booking website showing the owner\u2019s own fleet, with enquiries and a clean mobile layout.', ['React', 'Tailwind'], 'https://bluesky-escapes.vercel.app', '/work-bluesky.jpg', C[0]],
  ['The S Cafe', 'Online ticket booking for New Year live nights with PDF tickets, payment proof upload and an admin panel for sales and seats.', ['React', 'Supabase'], 'https://thescafe.vercel.app', '/work-cafe.jpg', C[3]],
]

function Shot({ url, local, alt, color }) {
  const shots = [local, `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1000&h=640`]
  const [i, setI] = useState(0)
  return (
    <div className="mb-5 h-44 overflow-hidden rounded-xl border border-ink/10" style={{ background: `color-mix(in srgb, ${color} 18%, transparent)` }}>
      {i < shots.length && <img src={shots[i]} alt={alt} loading="lazy" onError={() => setI(i + 1)} className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />}
    </div>
  )
}

function Work() {
  return (
    <Section id="work" num="03" label="Work" color={C[2]} title="Recent projects" sub="Real client work, built end to end.">
      <div className="grid gap-5 md:grid-cols-2">
        {work.map(([t, d, tags, url, local, col]) => (
          <Card key={t} color={col} className="group lift rv p-7">
            <Shot url={url} local={local} alt={`${t} website preview`} color={col} />
            <h3 className="font-display text-xl font-bold">{t}</h3>
            <p className="mt-2 leading-relaxed text-mute">{d}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">{tags.map((x) => <span key={x} className="rounded-full border border-ink/15 px-3 py-1 text-xs text-mute">{x}</span>)}</div>
              <a href={url} target="_blank" rel="noreferrer" className="text-sm font-semibold hover:underline" style={{ color: col }}>Visit live site &#8599;</a>
            </div>
          </Card>
        ))}
      </div>
      <Card className="rv mt-5 flex flex-wrap items-center justify-between gap-3 !border-dashed px-7 py-6">
        <p className="font-display text-xl font-bold">Many more things are coming soon<span className="soon-dots" aria-hidden="true"><i /><i /><i /></span></p>
        <span className="text-sm text-mute">New projects are on the way. Stay tuned.</span>
      </Card>
    </Section>
  )
}

const skills = ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'Supabase', 'Responsive design', 'Meta Ads Manager', 'Ad creatives', 'Promo reels']
function Resume() {
  return (
    <Section id="resume" num="04" label="Resume" color={C[3]} title="About me and skills">
      <Card className="rv grid gap-8 p-8 md:grid-cols-[1.2fr_1fr] md:p-10">
        <div>
          <p className="leading-relaxed text-mute">I design, build and promote websites for small businesses. I work directly with owners, so you talk to the person who does the work and changes happen fast.</p>
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn btn-main mt-7">Download resume (PDF)</a>
        </div>
        <div>
          <h3 className="mb-3 font-display text-lg font-bold">Skills</h3>
          <ul className="flex flex-wrap gap-2">
            {skills.map((s, i) => <li key={s} className="rounded-full bg-ink/5 px-3.5 py-1.5 text-sm" style={{ border: `1px solid ${C[i % 5]}77` }}>{s}</li>)}
          </ul>
        </div>
      </Card>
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
    ['WhatsApp', '+91 78763 43927', WA, <IconWA key="w" size={20} />, '#25d366'],
    ['Business Instagram', '@creatorrishi.in', IG_BIZ, <IconIG key="b" />, C[3]],
    ['Personal Instagram', '@gitanshugautam05', IG_ME, <IconIG key="p" />, C[0]],
  ]
  return (
    <Section id="contact" num="05" label="Contact" color={C[4]} title="Let&rsquo;s build yours" sub="Tell me what you need. Your message opens in WhatsApp and I reply there.">
      <div className="grid gap-5 md:grid-cols-2">
        <Card className="rv p-7">
          <form onSubmit={send} className="space-y-3">
            <input aria-label="Your name" placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
            <textarea aria-label="What do you need?" rows="5" required placeholder="What do you need? Website, ads, reels..." value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} />
            <button className="btn btn-main w-full" type="submit">Send on WhatsApp</button>
          </form>
        </Card>
        <Card className="rv divide-y divide-ink/10">
          {rows.map(([l, v, h, ic, c]) => (
            <a key={l} href={h} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 px-7 py-6 transition-colors hover:bg-ink/[.04]">
              <span><span className="block text-sm text-mute">{l}</span><span className="mt-1 block font-display text-xl font-bold">{v}</span></span>
              <span style={{ color: c }}>{ic}</span>
            </a>
          ))}
        </Card>
      </div>
    </Section>
  )
}

function FloatingWA() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 2500)
    return () => clearTimeout(t)
  }, [])
  return (
    <div className="fixed bottom-5 right-4 z-50 flex items-end gap-3 sm:right-6">
      {show && (
        <div className="wa-pop relative mb-1 rounded-2xl rounded-br-sm border border-ink/10 bg-card px-4 py-3 text-sm font-semibold shadow-2xl">
          How can I help you?
          <button onClick={() => setShow(false)} aria-label="Close" className="absolute -left-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-ink text-xs leading-none text-bg">&times;</button>
        </div>
      )}
      <a href={`${WA}?text=${encodeURIComponent('Hi Rishi, I need some help.')}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="wa-btn grid h-14 w-14 place-items-center rounded-full text-white">
        <IconWA size={30} />
      </a>
    </div>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Nav />
      <main><Hero /><Services /><Process /><Work /><Resume /><Contact /></main>
      <footer className="px-5 pb-10 pt-6 text-center text-sm text-mute">&copy; {new Date().getFullYear()} Rishi. Websites, Meta ads and promo reels.</footer>
      <FloatingWA />
    </>
  )
}
