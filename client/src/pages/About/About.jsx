import { Container, PageHero, SectionHeading, Btn } from '../../components/common/Ui'
import { Reveal, Stagger, StaggerItem } from '../../components/common/Motion'
import { GrowthConnectionArt } from '../../components/illustrations/AnimatedLines'
import { org, founder } from '../../data/siteData'
import { Target, Eye, HeartHandshake, CheckCircle2 } from 'lucide-react'
import { ImageReveal } from '../../components/premium/ImageReveal'
import { InteractiveCard } from '../../components/premium/InteractiveCard'

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Rooted in compassion. Driven by purpose." subtitle="CATHYS EMPOWERMENT FOUNDATION exists to equip young women with the skills, confidence, and opportunities they need to build independent and fulfilling lives." image="https://images.pexels.com/photos/39425931/pexels-photo-39425931.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1600">
        <Btn to="/programmes" variant="gold">Explore Our Programmes</Btn>
      </PageHero>

      <section className="py-24 sm:py-28">
        <Container className="relative grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="pointer-events-none absolute -left-6 top-0 hidden w-64 opacity-60 lg:block" aria-hidden="true">
            <GrowthConnectionArt className="h-auto w-full" />
          </div>
          <Reveal className="lg:col-span-6">
            <p className="eyebrow-line inline-flex items-center text-[13px] font-semibold uppercase tracking-[0.24em] text-gold">Our Story</p>
            <h2 className="mt-5 font-heading text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.1] text-primary-dark">Building pathways to independence</h2>
            <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-muted">
              <p>CATHYS EMPOWERMENT FOUNDATION is a nonprofit organisation dedicated to the social and economic empowerment of young women. We believe that when a woman is equipped with practical skills, mentorship, and the right support, she can transform her life, uplift her family, and strengthen her community.</p>
              <p>Through vocational training, entrepreneurship development, mentorship, and life-skills education, we help women move from vulnerability to confidence, from dependence to self-reliance, and from potential to purpose.</p>
              <p>Our work is grounded in real community needs and delivered through programmes in Arochukwu and Umuahia, Abia State, Nigeria.</p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6" delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              <ImageReveal src="https://images.pexels.com/photos/12672239/pexels-photo-12672239.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800" alt="Nigerian tailor working at a sewing machine during vocational training" className="h-72 sm:h-96" imgClassName="h-72 sm:h-96 w-full object-cover" />
              <ImageReveal src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800" alt="Confident Nigerian woman professional portrait" className="h-72 sm:h-96 mt-10" imgClassName="h-72 sm:h-96 w-full object-cover" delay={0.12} />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-24 sm:py-28 bg-cream">
        <Container className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <InteractiveCard className="h-full bg-white p-10 border border-[#e8e0d5]">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/8 text-primary"><Eye strokeWidth={1.5} /></div>
              <h3 className="mt-6 font-heading text-3xl text-primary-dark">Our Vision</h3>
              <p className="mt-4 text-muted leading-relaxed text-[17px]">{org.vision}</p>
            </InteractiveCard>
          </Reveal>
          <Reveal delay={0.1}>
            <InteractiveCard className="h-full bg-white p-10 border border-[#e8e0d5]">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold"><Target strokeWidth={1.5} /></div>
              <h3 className="mt-6 font-heading text-3xl text-primary-dark">Our Mission</h3>
              <p className="mt-4 text-muted leading-relaxed text-[17px]">{org.mission}</p>
            </InteractiveCard>
          </Reveal>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading center eyebrow="Our Aims" title="What we work toward" />
          <Stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {org.aims.map((a, i) => (
              <StaggerItem key={i}>
                <InteractiveCard className="h-full">
                  <div className="flex gap-4 p-6 border border-[#e8e0d5] bg-[#FBF8F3] h-full">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                    <p className="text-[15px] leading-relaxed text-ink/85">{a}</p>
                  </div>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="py-24 sm:py-28 bg-primary-dark text-white">
        <Container>
          <SectionHeading light center eyebrow="Our Objectives" title="How we make it happen" subtitle="Our objectives guide every programme, partnership, and community initiative we deliver." />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2">
            {org.objectives.map((o, i) => (
              <StaggerItem key={i}>
                <div className="flex gap-4 p-6 border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-colors duration-300">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/15 text-[12px] font-semibold text-gold-light">{i + 1}</span>
                  <p className="text-[15px] leading-relaxed text-cream/80">{o}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Scroll-story: founder */}
      <section className="py-24 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              {founder.image ? (
                <ImageReveal src={founder.image} alt={founder.name} className="w-full aspect-[4/5]" imgClassName="w-full aspect-[4/5] object-cover object-top" />
              ) : (
                <div className="w-full aspect-[4/5] bg-[#e8e0d5] border border-[#d8cfc2] flex items-end p-8 overflow-hidden relative">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(197,161,90,0.18),transparent_55%)]" />
                  <div className="relative">
                    <p className="font-heading text-2xl text-primary-dark">{founder.name}</p>
                    <p className="mt-2 text-sm text-muted">{founder.role}</p>
                    <p className="mt-4 text-xs text-muted">Official founder photograph to be published by the foundation.</p>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
          <div className="lg:col-span-7 lg:pl-8">
            <Reveal>
              <p className="eyebrow-line inline-flex items-center text-[13px] font-semibold uppercase tracking-[0.24em] text-gold">Meet Our Founder</p>
              <h2 className="mt-5 font-heading text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] text-primary-dark">{founder.name}</h2>
              <p className="mt-2 text-muted italic font-heading text-lg">{founder.nee}</p>
              <p className="mt-3 text-sm font-medium tracking-wide text-primary">{founder.role}</p>
            </Reveal>
            <div className="mt-10 space-y-6">
              {founder.bio.map((p, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <div className="border-l border-gold/30 pl-6">
                    <p className="text-[17px] leading-relaxed text-muted">{p}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.15}>
              <div className="mt-10 bg-cream border border-[#e8e0d5] p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Founding belief</p>
                <p className="mt-3 font-heading text-2xl leading-[1.35] text-primary-dark">When women are equipped with practical support, they can transform their own lives and strengthen their communities.</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28 bg-cream">
        <Container>
          <SectionHeading center eyebrow="Our Values" title="The principles that guide us" />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {org.values.map((v) => (
              <StaggerItem key={v.title}>
                <InteractiveCard className="h-full bg-white border border-[#e8e0d5]">
                  <div className="p-8 h-full">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/12 text-gold"><HeartHandshake className="h-5 w-5" strokeWidth={1.5} /></div>
                    <h3 className="mt-5 font-heading text-2xl text-primary-dark">{v.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{v.text}</p>
                  </div>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <Reveal className="border border-[#e8e0d5] bg-[#FBF8F3] p-10 sm:p-14 text-center max-w-4xl mx-auto">
            <p className="eyebrow-line inline-flex items-center text-[13px] font-semibold uppercase tracking-[0.24em] text-gold">Our Team</p>
            <h2 className="mt-5 font-heading text-3xl sm:text-4xl text-primary-dark">Management Team</h2>
            <p className="mx-auto mt-5 max-w-2xl text-muted leading-relaxed">Our management team information will be published here soon. CATHYS EMPOWERMENT FOUNDATION is committed to transparent, accountable leadership in service of our mission.</p>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
