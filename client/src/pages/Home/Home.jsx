import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Calendar, ArrowUpRight, Scissors, Sparkles, Heart, ChefHat, Palette, Monitor, TrendingUp, Users, HandHeart, Handshake, GraduationCap } from 'lucide-react'
import { Container, SectionHeading, Btn, StatCard, Badge } from '../../components/common/Ui'
import { Reveal, Stagger, StaggerItem } from '../../components/common/Motion'
import { org, projects, stats, stories as fallbackStories, events, involvement } from '../../data/siteData'
import { api } from '../../api/client'

const iconMap = { Scissors, Sparkles, Heart, ChefHat, Palette, Monitor, TrendingUp, Users, HandHeart, Gift: Heart, Handshake, GraduationCap }
function Icon({ name, className }) { const I = iconMap[name] || Sparkles; return <I className={className} strokeWidth={1.5} /> }

const featuredPrograms = [
  {
    slug: 'tailoring-fashion-design',
    number: '01',
    label: 'Vocational pathway',
    title: 'Vocational Skills Development',
    summary: 'Hands-on training in market-ready trades that helps young women build confidence, earn income, and create sustainable livelihoods.',
    image: 'https://images.pexels.com/photos/12672239/pexels-photo-12672239.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1200',
    alt: 'Nigerian woman learning tailoring at a sewing machine',
  },
  {
    slug: 'entrepreneurship',
    number: '02',
    label: 'Business readiness',
    title: 'Entrepreneurship Development',
    summary: 'Practical guidance in business planning, financial literacy, and enterprise growth for women ready to build something of their own.',
    image: 'https://images.pexels.com/photos/29640442/pexels-photo-29640442.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1200',
    alt: 'African women collaborating on a business idea with a laptop',
  },
  {
    slug: 'mentorship-leadership',
    number: '03',
    label: 'Guidance & growth',
    title: 'Mentorship & Leadership',
    summary: 'Supportive mentorship that strengthens voice, self-belief, and leadership so participants can navigate life and work with clarity.',
    image: 'https://images.pexels.com/photos/34769112/pexels-photo-34769112.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1200',
    alt: 'Women in a supportive mentorship conversation',
  },
  {
    slug: 'digital-skills',
    number: '04',
    label: 'Future-ready skills',
    title: 'Digital Skills Training',
    summary: 'Foundational digital tools and workplace skills that open doors to modern opportunities, remote work, and online enterprise.',
    image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1200',
    alt: 'African woman working on a laptop during digital skills training',
  },
  {
    slug: 'mentorship-leadership',
    number: '05',
    label: 'Personal growth',
    title: 'Life Skills & Personal Development',
    summary: 'Practical life skills, confidence-building, and personal development that support wellbeing, resilience, and informed decision-making.',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1200',
    alt: 'Confident African woman representing personal growth and leadership',
  },
]

function StoryCard({ story, featured = false }) {
  const name = story.name || 'Programme participant'
  const location = [story.programme, story.location].filter(Boolean).join(' · ')
  const isPlaceholder = /representative/i.test(name)

  return (
    <article className={`group h-full ${featured ? '' : 'flex flex-col'}`}>
      <div className={`relative overflow-hidden bg-[#d8cfc2] ${featured ? 'aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5]' : 'aspect-[4/5]'}`}>
        <img
          src={story.image}
          alt={isPlaceholder ? `${story.programme || 'Programme'} participant portrait` : `${name} portrait`}
          className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f24]/88 via-[#1a0f24]/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light/90">{story.programme || 'CATHYS Foundation'}</p>
          <p className={`mt-3 font-heading leading-[1.2] text-white ${featured ? 'text-[1.7rem] sm:text-[2rem]' : 'text-[1.45rem] sm:text-[1.65rem]'}`}>
            {isPlaceholder ? 'A journey toward confidence and independence' : name}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-cream/78">{location}</p>
        </div>
      </div>

      <div className={`${featured ? 'bg-white p-6 sm:p-8 border border-[#e8e0d5] border-t-0' : 'bg-white p-6 border border-[#e8e0d5] border-t-0 flex-1 flex flex-col'}`}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Her story</p>
        <p className={`mt-4 font-heading leading-[1.7] text-ink/85 ${featured ? 'text-[1.2rem] sm:text-[1.35rem]' : 'text-[1.05rem]'}`}>
          “{story.quote}”
        </p>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-[#ece4d8] pt-5">
          <div>
            <p className="text-sm font-semibold text-primary-dark">{name}</p>
            <p className="mt-1 text-[13px] text-muted">{story.location || 'Nigeria'}</p>
          </div>
          {story.outcome && (
            <p className="max-w-[16rem] text-[11px] font-semibold uppercase tracking-[0.14em] leading-relaxed text-primary/80 sm:text-right">
              {story.outcome}
            </p>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Home() {
  const [stories, setStories] = useState(fallbackStories)
  useEffect(() => { api.get('/testimonials/public').then(r => { if (Array.isArray(r.data) && r.data.length) setStories(r.data) }).catch(() => {}) }, [])
  const featuredStory = stories[0]
  const otherStories = stories.slice(1, 3)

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
            <div className="relative pb-10 sm:pb-0">
              <img src="https://images.pexels.com/photos/12672239/pexels-photo-12672239.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1200" alt="Nigerian woman tailoring at a sewing machine in a training setting" className="aspect-[4/5] w-full object-cover" />
              <div className="absolute bottom-0 right-0 sm:-bottom-6 sm:-right-6 lg:-right-8 bg-cream p-5 sm:p-8 shadow-[0_12px_40px_rgba(40,37,45,0.08)] max-w-[15rem] sm:max-w-[17rem]">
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

      <section className="py-20 sm:py-28 bg-[#FBF8F3]">
        <Container>
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow-line inline-flex items-center text-[12px] font-semibold uppercase tracking-[0.24em] text-gold">Our Programs</p>
              <h2 className="mt-5 font-heading text-[clamp(2rem,7vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-primary-dark">
                Practical pathways to independence
              </h2>
              <p className="mt-5 text-[16px] sm:text-lg leading-relaxed text-muted max-w-xl">
                Every program is designed to meet women where they are, offering skills, support, and confidence for a more independent future.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 sm:mt-16 space-y-10 sm:space-y-12">
            {featuredPrograms.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.04}>
                <article className="group grid gap-0 border border-[#e7ddd0] bg-white lg:grid-cols-12 lg:items-stretch">
                  <Link to={`/programmes/${p.slug}`} className="relative block overflow-hidden bg-[#d8cfc2] lg:col-span-6 min-h-[280px] sm:min-h-[360px] lg:min-h-[420px]">
                    <img
                      src={p.image}
                      alt={p.alt}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f24]/35 via-transparent to-transparent lg:bg-gradient-to-r" />
                    <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
                      <span className="inline-flex bg-white/92 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary-dark backdrop-blur-sm">
                        {p.number} / {p.label}
                      </span>
                    </div>
                  </Link>

                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:p-12">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">{p.label}</p>
                    <h3 className="mt-4 font-heading text-[1.85rem] sm:text-[2.2rem] lg:text-[2.5rem] leading-[1.1] text-primary-dark">
                      {p.title}
                    </h3>
                    <p className="mt-5 max-w-xl text-[15px] sm:text-[17px] leading-relaxed text-muted">
                      {p.summary}
                    </p>
                    <div className="mt-8 flex items-center gap-4">
                      <span className="h-px w-10 bg-gold/70" aria-hidden="true" />
                      <Link
                        to={`/programmes/${p.slug}`}
                        className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-wide text-primary transition-colors duration-300 hover:text-primary-dark"
                      >
                        Explore Program
                        <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 sm:mt-12">
            <Link to="/programmes" className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-wide text-primary hover:text-primary-dark transition-colors">
              View all programmes <ArrowUpRight size={16} />
            </Link>
          </Reveal>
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

      <section className="py-20 sm:py-28 bg-[#FBF8F3]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow-line inline-flex items-center text-[12px] font-semibold uppercase tracking-[0.24em] text-gold">Success Stories</p>
                <h2 className="mt-5 font-heading text-[clamp(2rem,7vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-primary-dark">
                  Lives shaped by opportunity
                </h2>
                <p className="mt-5 max-w-2xl text-[16px] sm:text-lg leading-relaxed text-muted">
                  Behind every programme is a woman gaining skill, confidence, and the support to build a future on her own terms.
                </p>
              </Reveal>
            </div>
            <Reveal className="lg:col-span-5 lg:pb-2">
              <p className="max-w-md text-[14px] leading-relaxed text-muted lg:ml-auto">
                Every story is shared with care and dignity. Where full personal details are not yet published, we use respectful placeholders until consented stories are available.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 sm:mt-16 grid gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-7">
              {featuredStory && <StoryCard story={featuredStory} featured />}
            </Reveal>

            <div className="lg:col-span-5 flex flex-col gap-8">
              {otherStories.map((s, i) => (
                <Reveal key={s._id || `${s.name}-${i}`} delay={i * 0.08}>
                  <StoryCard story={s} />
                </Reveal>
              ))}
              <Reveal delay={0.12}>
                <div className="border border-[#ddd2c2] bg-primary p-7 sm:p-8 text-cream">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">The heart of our work</p>
                  <p className="mt-4 font-heading text-[1.7rem] leading-[1.25] text-white">
                    When a woman has the right support, her progress reaches far beyond herself.
                  </p>
                  <Link to="/success-stories" className="mt-7 inline-flex items-center gap-2 text-[13px] font-semibold tracking-wide text-gold-light hover:text-white transition-colors">
                    Read more stories <ArrowRight size={15} />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal>
            <p className="mt-10 text-[12px] leading-relaxed text-muted max-w-3xl">
              Names and personal details shown as representative placeholders will be replaced with verified beneficiary stories and photographs shared with consent.
            </p>
          </Reveal>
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
