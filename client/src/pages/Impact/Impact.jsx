import { MapPin } from 'lucide-react'
import { Container, PageHero, SectionHeading, StatCard } from '../../components/common/Ui'
import { Reveal, Stagger, StaggerItem } from '../../components/common/Motion'
import { projects, stats } from '../../data/siteData'

export default function Impact() {
  return (
    <>
      <PageHero eyebrow="Our Impact" title="Making a difference where it matters" subtitle="Through community-based programmes in Abia State, CATHYS EMPOWERMENT FOUNDATION is helping young women gain skills, confidence, and pathways to independence." image="https://images.pexels.com/photos/38500516/pexels-photo-38500516.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1600" />

      <section className="py-24 sm:py-28 bg-primary text-white grain relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]" style={{backgroundImage:'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize:'32px 32px'}} />
        <Container className="relative">
          <SectionHeading light center eyebrow="Reported Reach" title="Impact at a glance" subtitle="Figures below are reported by the foundation from its community programmes." />
          <div className="mt-14 grid grid-cols-2 gap-10 lg:grid-cols-4">
            {stats.map((s) => <StatCard key={s.label} value={s.value} label={s.label} light />)}
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Projects & Programmes" title="Our work in the community" subtitle="Our existing projects reflect a practical commitment to empowerment, livelihoods, and community wellbeing." />
          <div className="mt-16 space-y-16">
            {projects.map((p, i) => (
              <Reveal key={p.title}>
                <div className={`grid gap-10 lg:grid-cols-12 lg:items-center`}>
                  <div className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="overflow-hidden">
                      <img src={p.image} alt={`${p.title} - CATHYS EMPOWERMENT FOUNDATION community impact`} className="w-full h-[22rem] sm:h-[28rem] object-cover" />
                    </div>
                  </div>
                  <div className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <p className="flex items-center gap-2 text-[13px] font-medium tracking-wide text-gold"><MapPin size={14} />{p.location}</p>
                    <h3 className="mt-4 font-heading text-3xl sm:text-4xl text-primary-dark leading-tight">{p.title}</h3>
                    <p className="mt-5 text-[17px] leading-relaxed text-muted">{p.description}</p>
                    <p className="mt-7 inline-flex border-b border-gold/40 pb-1 text-[13px] font-semibold tracking-wide text-primary">{p.impact}</p>
                  </div>
                </div>
              </Reveal>
            ))}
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
                <div className="flex gap-4 bg-white p-6 border border-[#e8e0d5]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  <p className="text-[15px] text-muted leading-relaxed">{a}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal><p className="mt-8 text-center text-xs text-muted">Impact figures are reported by CATHYS EMPOWERMENT FOUNDATION and reflect programme outreach and activities.</p></Reveal>
        </Container>
      </section>
    </>
  )
}







