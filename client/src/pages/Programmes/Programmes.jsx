import { Container, PageHero, SectionHeading, Badge } from '../../components/common/Ui'
import { Reveal, Stagger, StaggerItem } from '../../components/common/Motion'
import { programmes } from '../../data/siteData'
import { ArrowRight, Scissors, Sparkles, Heart, ChefHat, Palette, Monitor, TrendingUp, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { InteractiveCard } from '../../components/premium/InteractiveCard'
import { ImageReveal } from '../../components/premium/ImageReveal'

const iconMap = { Scissors, Sparkles, Heart, ChefHat, Palette, Monitor, TrendingUp, Users }
function Icon({ name, className }) { const I = iconMap[name] || Sparkles; return <I className={className} strokeWidth={1.5} /> }

export default function Programmes() {
  return (
    <>
      <PageHero eyebrow="Our Programmes" title="Skills that open doors" subtitle="From vocational training to entrepreneurship and mentorship, our programmes are designed to help young women build confident, independent futures." image="https://images.pexels.com/photos/41236390/pexels-photo-41236390.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1600" />

      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading center eyebrow="What We Offer" title="Programmes built for real opportunity" subtitle="Each programme combines practical training with the support and confidence women need to turn skills into sustainable livelihoods." />
          <Stagger className="mt-14 grid gap-8 md:grid-cols-2">
            {programmes.map((p) => (
              <StaggerItem key={p.slug}>
                <InteractiveCard className="h-full bg-white border border-[#e8e0d5]">
                  <Link to={`/programmes/${p.slug}`} className="group grid sm:grid-cols-[42%_1fr] h-full overflow-hidden">
                    <div className="min-h-[16rem]">
                      <ImageReveal src={p.image} alt={`${p.title} programme in Nigeria`} className="h-full" imgClassName="h-full min-h-[16rem] w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]" />
                    </div>
                    <div className="p-7 sm:p-8 flex flex-col">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cream text-primary border border-[#e8e0d5]"><Icon name={p.icon} className="h-5 w-5" /></div>
                        <Badge tone="green">{p.status}</Badge>
                      </div>
                      <h3 className="mt-5 font-heading text-2xl text-primary-dark leading-tight group-hover:text-primary transition-colors">{p.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-muted flex-1">{p.summary}</p>
                      <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold tracking-wide text-primary">View programme <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" /></span>
                    </div>
                  </Link>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="py-20 bg-cream border-y border-[#e8e0d5]">
        <Container>
          <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow-line inline-flex items-center text-[13px] font-semibold uppercase tracking-[0.24em] text-gold">Take the next step</p>
              <h2 className="mt-4 font-heading text-3xl sm:text-4xl text-primary-dark">Ready to begin your journey?</h2>
              <p className="mt-4 text-muted leading-relaxed">Apply for a programme and take a practical step toward economic independence and personal growth.</p>
            </div>
            <Link to="/get-involved#apply" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-[13px] font-semibold tracking-wide text-white hover:bg-primary-dark transition-all duration-300 hover:-translate-y-0.5 self-start shrink-0">Apply for a Programme <ArrowRight size={16} /></Link>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
