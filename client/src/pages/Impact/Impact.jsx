import { MapPin } from 'lucide-react'
import { Container, PageHero, SectionHeading, StatCard } from '../../components/common/Ui'
import { Reveal, Stagger, StaggerItem } from '../../components/common/Motion'
import { projects, stats } from '../../data/siteData'
import { ImageReveal } from '../../components/premium/ImageReveal'
import { InteractiveCard } from '../../components/premium/InteractiveCard'

export default function Impact() {
  return (
    <>
      <PageHero eyebrow="Our Impact" title="Making a difference where it matters" subtitle="Through community-based programmes in Abia State, CATHYS EMPOWERMENT FOUNDATION is helping young women gain skills, confidence, and pathways to independence." image="https://images.pexels.com/photos/38500516/pexels-photo-38500516.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1600" />

      <section className="py-24 sm:py-28 bg-primary text-white grain relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <Container className="relative">
          <SectionHeading light center eyebrow="Reported Reach" title="Impact at a glance" subtitle="Figures below are reported by the foundation from its community programmes." />
          <div className="mt-14 grid grid-cols-2 gap-10 lg:grid-cols-4">
            {stats.map((s) => <StatCard key={s.label} value={s.value} label={s.label} light />)}
          </div>
        </Container>
      </section>

      {/* Scroll-story: impact journey */}
      <section className="py-24 sm:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHeading eyebrow="Projects & Programmes" title="Our work in the community" subtitle="Our existing projects reflect a practical commitment to empowerment, livelihoods, and community wellbeing." />
                <div className="mt-10 hidden lg:block border-l border-gold/30 pl-6 space-y-5">
                  {projects.map((p, i) => (
                    <div key={p.title} className="relative">
                      <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-gold/70" />
                      <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-primary/70">{String(i + 1).padStart(2, '0')}</p>
                      <p className="mt-1 text-sm text-muted leading-relaxed">{p.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-8 space-y-14 sm:space-y-16">
              {projects.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.04}>
                  <article className="group grid gap-0 border border-[#e8e0d5] bg-white overflow-hidden">
                    <div className="overflow-hidden">
                      <ImageReveal src={p.image} alt={`${p.title} - CATHYS EMPOWERMENT FOUNDATION community impact`} className="h-[20rem] sm:h-[26rem]" imgClassName="w-full h-[20rem] sm:h-[26rem] object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]" />
                    </div>
                    <div className="p-7 sm:p-9">
                      <div className="flex flex-wrap items-center gap-3 justify-between">
                        <p className="flex items-center gap-2 text-[13px] font-medium tracking-wide text-gold"><MapPin size={14} />{p.location}</p>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Project {String(i + 1).padStart(2, '0')}</span>
                      </div>
                      <h3 className="mt-4 font-heading text-3xl sm:text-4xl text-primary-dark leading-tight">{p.title}</h3>
                      <p className="mt-5 text-[16px] sm:text-[17px] leading-relaxed text-muted max-w-2xl">{p.description}</p>
                      <p className="mt-7 inline-flex border-b border-gold/40 pb-1 text-[13px] font-semibold tracking-wide text-primary">{p.impact}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28 bg-cream">
        <Container>
          <SectionHeading center eyebrow="Achievements" title="What we have achieved so far" />
          <Stagger className="mt-12 mx-auto max-w-3xl space-y-4">
            {[
              'Over 20 young women empowered in Arochukwu, Abia State.',
              'Approximately 30 young women reached through the Umuahia branch.',
              'Vocational training delivered in tailoring, hairdressing, patisserie and other skills.',
              'Support provided to help some beneficiaries establish businesses in Amuvi, Arochukwu.',
              'A foundation building established in Amuvi, Arochukwu, with a branch in Umuahia.',
              'Community support extended to Saviourite Clinic and Maternity, Amuvi, Arochukwu.',
            ].map((a) => (
              <StaggerItem key={a}>
                <InteractiveCard className="bg-white border border-[#e8e0d5]">
                  <div className="flex gap-4 p-6">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    <p className="text-[15px] text-muted leading-relaxed">{a}</p>
                  </div>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal><p className="mt-8 text-center text-xs text-muted">Impact figures are reported by CATHYS EMPOWERMENT FOUNDATION and reflect programme outreach and activities.</p></Reveal>
        </Container>
      </section>
    </>
  )
}
