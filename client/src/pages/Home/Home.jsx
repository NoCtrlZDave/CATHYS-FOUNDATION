import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Calendar, Quote, ArrowUpRight, Scissors, Sparkles, Heart, ChefHat, Palette, Monitor, TrendingUp, Users, HandHeart, Handshake, GraduationCap, Gift } from 'lucide-react'
import { Container, SectionHeading, Btn, StatCard, Badge } from '../../components/common/Ui'
import { Reveal, Stagger, StaggerItem } from '../../components/common/Motion'
import { org, programmes, projects, stats, stories as fallbackStories, events, involvement } from '../../data/siteData'
import { api } from '../../api/client'

const iconMap = { Scissors, Sparkles, Heart, ChefHat, Palette, Monitor, TrendingUp, Users, HandHeart, Gift: Heart, Handshake, GraduationCap }
function Icon({ name, className }) { const I = iconMap[name] || Sparkles; return <I className={className} strokeWidth={1.5} /> }

export default function Home() {
  const [stories, setStories] = useState(fallbackStories)
  useEffect(() => { api.get('/testimonials/public').then(r => { if (Array.isArray(r.data) && r.data.length) setStories(r.data) }).catch(() => {}) }, [])
  return (
    <>
      <section className="grain relative overflow-hidden bg-[#1f112b] text-white">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/41236390/pexels-photo-41236390.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1800" alt="Nigerian tailor and apprentice working in a workshop" className="h-full w-full object-cover object-[center_30%] opacity-28" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a0f24] via-[#2a1838]/88 to-[#2a1838]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f24] via-transparent to-[#1a0f24]/20" />
        </div>
        <Container className="relative py-24 sm:py-32 lg:py-40">
          <div className="max-w-4xl">
            <Reveal>
              <p className="eyebrow-line mb-6 inline-flex items-center text-[13px] font-semibold uppercase tracking-[0.26em] text-gold-light">CATHYS Foundation</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="font-heading text-[clamp(2.6rem,6.5vw,5rem)] font-semibold leading-[1.04] tracking-[-0.025em]">
                Empowering Women.
                <span className="block text-gold-light mt-1">Transforming Lives.</span>
                <span className="block mt-1">Building Communities.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-2xl text-lg sm:text-xl leading-relaxed text-cream/82">{org.intro}</p>
            </Reveal>
            <Reveal delay={0.24} className="mt-10 flex flex-wrap gap-4">
              <Btn to="/programmes" variant="gold">Explore Our Programmes <ArrowRight size={16} /></Btn>
              <Btn to="/get-involved#donate" variant="outline">Support Our Mission</Btn>
            </Reveal>
          </div>
        </Container>
        <div className="relative border-t border-white/10 bg-[#1a0f24]/60 backdrop-blur-sm">
          <Container className="grid grid-cols-2 gap-8 py-8 sm:grid-cols-4">
            {stats.map((s) => <StatCard key={s.label} value={s.value} label={s.label} light />)}
          </Container>
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <img src="https://images.pexels.com/photos/12672239/pexels-photo-12672239.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1200" alt="Nigerian woman tailoring at a sewing machine in a training setting" className="aspect-[4/5] w-full object-cover" />
              <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-cream p-6 sm:p-8 shadow-[0_12px_40px_rgba(40,37,45,0.08)] max-w-[17rem]">
                <p className="font-heading text-3xl text-primary">20+</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">young women empowered through our Arochukwu programme.</p>
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-6 lg:pl-6">
            <SectionHeading eyebrow="Who We Are" title="A foundation built on compassion, dignity, and opportunity" subtitle="CATHYS Foundation is a nonprofit organisation dedicated to helping young women gain the skills, confidence, and support they need to become economically independent and thrive in their communities." />
            <Reveal delay={0.1}>
              <p className="mt-6 text-muted leading-relaxed">Inspired by a lifelong commitment to serving vulnerable and underprivileged people, the foundation works across Nigeria to deliver practical vocational training, mentorship, and entrepreneurship support that creates real, lasting change.</p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Btn to="/about" variant="primary" className="!text-white">Learn About Us</Btn>
                <Btn to="/impact" variant="outlineDark">See Our Impact</Btn>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28 bg-cream">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="h-full bg-primary p-10 sm:p-12 text-white">
                <p className="eyebrow-line inline-flex items-center text-[13px] font-semibold uppercase tracking-[0.24em] text-gold-light">Our Vision</p>
                <h3 className="mt-6 font-heading text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.25] text-cream">{org.vision}</h3>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full bg-white p-10 sm:p-12 border border-[#e8e0d5]">
                <p className="eyebrow-line inline-flex items-center text-[13px] font-semibold uppercase tracking-[0.24em] text-gold">Our Mission</p>
                <h3 className="mt-6 font-heading text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.25] text-primary-dark">{org.mission}</h3>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Our Programmes" title="Practical skills for independent futures" subtitle="Hands-on training and support across vocations that open doors to employment, entrepreneurship, and personal growth." />
            <Reveal><Link to="/programmes" className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-wide text-primary hover:text-primary-dark transition-colors shrink-0">View all programmes <ArrowUpRight size={16} /></Link></Reveal>
          </div>
          <Stagger className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {programmes.map((p) => (
              <StaggerItem key={p.slug}>
                <Link to={`/programmes/${p.slug}`} className="group block">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cream text-primary border border-[#e8e0d5] transition-all duration-300 group-hover:bg-primary group-hover:text-cream group-hover:border-primary">
                    <Icon name={p.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-heading text-[1.6rem] leading-tight text-primary-dark group-hover:text-primary transition-colors">{p.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold tracking-wide text-primary">Learn more <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" /></span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="py-24 sm:py-28 bg-cream">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Our Impact" title="Real work. Real communities." subtitle="CATHYS Foundation has already begun changing lives through community-based programmes in Abia State, Nigeria." />
            <Reveal><Btn to="/impact" variant="outlineDark" className="shrink-0">View all projects</Btn></Reveal>
          </div>
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {projects.slice(0, 2).map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <article className="group bg-white">
                  <div className="overflow-hidden">
                    <img src={p.image} alt={`${p.title} project - CATHYS Foundation`} className="h-72 w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]" />
                  </div>
                  <div className="p-8">
                    <p className="flex items-center gap-2 text-[13px] font-medium tracking-wide text-gold"><MapPin size={14} />{p.location}</p>
                    <h3 className="mt-3 font-heading text-3xl text-primary-dark leading-tight">{p.title}</h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted">{p.description}</p>
                    <p className="mt-6 inline-flex border-b border-gold/40 pb-1 text-[13px] font-semibold text-primary">{p.impact}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="grain relative overflow-hidden bg-primary py-24 sm:py-28 text-white">
        <div className="absolute inset-0 opacity-[0.07]" style={{backgroundImage:'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize:'32px 32px'}} />
        <Container className="relative">
          <SectionHeading center light eyebrow="Impact at a Glance" title="Growing impact, one woman at a time" subtitle="Our reported programme reach across community initiatives. Figures are presented as reported by the foundation." />
          <div className="mt-14 grid grid-cols-2 gap-10 lg:grid-cols-4">
            {stats.map((s) => <StatCard key={s.label} value={s.value} label={s.label} light />)}
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading center eyebrow="Success Stories" title="Lives changed through opportunity" subtitle="When women gain skills and support, they gain the power to transform their own lives and communities." />
          <Stagger className="mt-14 grid gap-8 md:grid-cols-3">
            {stories.slice(0,3).map((s, i) => (
              <StaggerItem key={s._id || i}>
                <div className="h-full bg-cream p-8 border border-[#e8e0d5]">
                  <Quote className="h-8 w-8 text-gold/50" strokeWidth={1.5} />
                  <p className="mt-5 text-[17px] leading-relaxed text-ink/85 font-heading italic">"{s.quote}"</p>
                  <div className="mt-8 flex items-center gap-4">
                    <img src={s.image} alt={s.name ? `${s.name}, ${s.programme}` : 'Programme participant'} className="h-12 w-12 rounded-full object-cover object-top grayscale-[15%]" />
                    <div>
                      <p className="font-semibold text-primary-dark text-sm">{s.name}</p>
                      <p className="text-xs text-muted mt-0.5">{s.programme} · {s.location}</p>
                    </div>
                  </div>
                  <p className="mt-5 text-[12px] font-semibold tracking-wide uppercase text-gold">{s.outcome}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal><p className="mt-8 text-center text-xs text-muted">* Representative story placeholders. Real beneficiary stories will be published with consent.</p></Reveal>
          <Reveal className="mt-6 text-center"><Btn to="/success-stories" variant="outlineDark">Read More Stories</Btn></Reveal>
        </Container>
      </section>

      <section className="py-24 sm:py-28 bg-cream">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Events & News" title="Gather. Learn. Grow." subtitle="Workshops, seminars, and community outreach bringing opportunity closer to women." />
            <Reveal><Btn to="/events" variant="outlineDark" className="shrink-0">All events</Btn></Reveal>
          </div>
          <Stagger className="mt-14 grid gap-8 md:grid-cols-3">
            {events.map((e) => (
              <StaggerItem key={e.slug}>
                <article className="group bg-white h-full flex flex-col border border-[#e8e0d5]">
                  <div className="overflow-hidden">
                    <img src={e.image} alt={`${e.title} event`} className="h-56 w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]" />
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <Badge>{e.type}</Badge>
                    <h3 className="mt-4 font-heading text-2xl text-primary-dark leading-tight">{e.title}</h3>
                    <div className="mt-4 space-y-1.5 text-[13px] text-muted">
                      <p className="flex items-center gap-2"><Calendar size={14} className="text-gold" />{new Date(e.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                      <p className="flex items-center gap-2"><MapPin size={14} className="text-gold" />{e.location}</p>
                    </div>
                    <p className="mt-4 text-[15px] text-muted leading-relaxed flex-1">{e.excerpt}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading center eyebrow="Get Involved" title="Be part of the change" subtitle="There are many ways to support the mission of CATHYS Foundation. Every action makes a difference." />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {involvement.map((item) => (
              <StaggerItem key={item.title}>
                <div className="h-full bg-cream p-8 border border-[#e8e0d5] flex flex-col transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/8 text-primary"><Icon name={item.icon} className="h-5 w-5" /></div>
                  <h3 className="mt-5 font-heading text-2xl text-primary-dark">{item.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted flex-1">{item.description}</p>
                  <Link to={item.href} className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold tracking-wide text-primary hover:text-primary-dark">{item.cta} <ArrowRight size={14} /></Link>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-primary-dark py-24 sm:py-28 text-white">
        <img src="https://images.pexels.com/photos/29640442/pexels-photo-29640442.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1600" alt="Nigerian women collaborating during a digital skills session" className="absolute inset-0 h-full w-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a0f24] via-primary-dark/95 to-primary-dark/80" />
        <Container className="relative">
          <div className="max-w-3xl mx-auto text-center">
            <Reveal>
              <p className="eyebrow-line inline-flex items-center justify-center text-[13px] font-semibold uppercase tracking-[0.24em] text-gold-light">Support Our Mission</p>
              <h2 className="mt-5 font-heading text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.1]">Your support can change a woman's future</h2>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-cream/80 leading-relaxed">Every donation helps us provide vocational training, tools, and mentorship to young women seeking economic independence and a better life.</p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Btn to="/get-involved#donate" variant="gold">Make a Donation</Btn>
                <Btn to="/get-involved#volunteer" variant="outline">Become a Volunteer</Btn>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  )
}












