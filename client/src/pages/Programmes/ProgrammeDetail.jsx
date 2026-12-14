import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Clock, Users, ArrowRight } from 'lucide-react'
import { Container, Badge, Btn } from '../../components/common/Ui'
import { Reveal } from '../../components/common/Motion'
import { programmes } from '../../data/siteData'

export default function ProgrammeDetail() {
  const { slug } = useParams()
  const p = programmes.find((x) => x.slug === slug)
  if (!p) {
    return <Container className="py-28 text-center"><p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">Not found</p><h1 className="mt-3 font-heading text-4xl text-primary-dark">Programme not found</h1><Link to="/programmes" className="mt-6 inline-block text-primary underline underline-offset-4">Back to programmes</Link></Container>
  }
  return (
    <>
      <section className="grain relative overflow-hidden bg-[#1f112b] text-white">
        <img src={p.image} alt={p.title} className="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a0f24] via-primary-dark/92 to-primary-dark/50" />
        <Container className="relative py-24 sm:py-32">
          <Reveal>
            <Link to="/programmes" className="inline-flex items-center gap-2 text-[13px] tracking-wide text-cream/70 hover:text-white transition-colors"><ArrowLeft size={15} /> Back to programmes</Link>
            <div className="mt-8"><Badge tone="green">{p.status}</Badge></div>
            <h1 className="mt-5 max-w-3xl font-heading text-[clamp(2.4rem,5.5vw,4.2rem)] font-semibold leading-[1.08]">{p.title}</h1>
            <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-cream/82">{p.summary}</p>
            <div className="mt-10"><Btn to={`/get-involved?programme=${encodeURIComponent(p.title)}#apply`} variant="gold">Apply for this Programme <ArrowRight size={16} /></Btn></div>
          </Reveal>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow-line inline-flex items-center text-[13px] font-semibold uppercase tracking-[0.24em] text-gold">About this programme</p>
            <h2 className="mt-5 font-heading text-3xl sm:text-4xl text-primary-dark">Building skill, confidence, and opportunity</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-muted">{p.description}</p>
            <h3 className="mt-12 font-heading text-2xl text-primary-dark">What you'll gain</h3>
            <ul className="mt-6 space-y-4">
              {['Practical, hands-on training from experienced facilitators', 'Confidence to apply your skills in real-life settings', 'Guidance toward employment or starting your own venture', 'A supportive community of women on a similar journey'].map((x) => (
                <li key={x} className="flex gap-4 text-[15px] text-muted leading-relaxed"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} /><span>{x}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <div className="bg-cream border border-[#e8e0d5] p-8 sm:p-10 sticky top-28">
              <h3 className="font-heading text-2xl text-primary-dark">Programme details</h3>
              <dl className="mt-8 space-y-6">
                <div className="flex gap-4"><Users className="h-5 w-5 text-gold shrink-0 mt-0.5" strokeWidth={1.5} /><div><dt className="text-sm font-semibold text-ink">Eligibility</dt><dd className="text-[15px] text-muted mt-1 leading-relaxed">{p.eligibility}</dd></div></div>
                <div className="flex gap-4"><Clock className="h-5 w-5 text-gold shrink-0 mt-0.5" strokeWidth={1.5} /><div><dt className="text-sm font-semibold text-ink">Duration</dt><dd className="text-[15px] text-muted mt-1 leading-relaxed">{p.duration}</dd></div></div>
                <div className="flex gap-4"><CheckCircle2 className="h-5 w-5 text-gold shrink-0 mt-0.5" strokeWidth={1.5} /><div><dt className="text-sm font-semibold text-ink">Status</dt><dd className="text-[15px] text-muted mt-1 leading-relaxed">{p.status}</dd></div></div>
              </dl>
              <Link to={`/get-involved?programme=${encodeURIComponent(p.title)}#apply`} className="mt-10 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-[13px] font-semibold tracking-wide text-white hover:bg-primary-dark transition-all duration-300">Apply Now <ArrowRight size={16} /></Link>
              <p className="mt-4 text-xs text-muted text-center leading-relaxed">No application fee. Applications are reviewed by our team.</p>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}

