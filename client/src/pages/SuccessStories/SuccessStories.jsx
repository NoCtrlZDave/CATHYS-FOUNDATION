import { useEffect, useState } from 'react'
import { Quote, MapPin } from 'lucide-react'
import { Container, PageHero, SectionHeading } from '../../components/common/Ui'
import { Reveal, Stagger, StaggerItem } from '../../components/common/Motion'
import { stories as fallbackStories } from '../../data/siteData'
import { api } from '../../api/client'

export default function SuccessStories() {
  const [stories, setStories] = useState(fallbackStories)
  useEffect(() => {
    api.get('/testimonials/public').then((r) => { if (Array.isArray(r.data) && r.data.length) setStories(r.data) }).catch(() => {})
  }, [])
  return (
    <>
      <PageHero eyebrow="Success Stories" title="Stories of strength and new beginnings" subtitle="Behind every skill learned is a woman gaining confidence, independence, and the power to shape her future." image="https://images.pexels.com/photos/30708868/pexels-photo-30708868.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1600" />
      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading center eyebrow="Beneficiary Voices" title="Real journeys, real transformation" subtitle="These stories reflect the kind of change CATHYS Foundation works to create. Real beneficiary stories are published with consent." />
          <Stagger className="mt-14 grid gap-8 md:grid-cols-3">
            {stories.map((s, i) => (
              <StaggerItem key={s._id || i}>
                <article className="bg-white border border-[#e8e0d5] h-full flex flex-col">
                  <div className="overflow-hidden">
                    <img src={s.image} alt={s.name ? `${s.name} testimonial` : 'Beneficiary story'} className="h-72 w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] hover:scale-[1.02]" loading="lazy" />
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                    <Quote className="h-8 w-8 text-gold/45" strokeWidth={1.5} />
                    <p className="mt-5 text-[17px] leading-relaxed text-ink/85 font-heading italic flex-1">"{s.quote}"</p>
                    <div className="mt-8 border-t border-[#e8e0d5] pt-5">
                      <p className="font-semibold text-primary-dark">{s.name}</p>
                      <p className="text-sm text-muted mt-1">{s.programme}</p>
                      <p className="text-sm text-muted flex items-center gap-1.5 mt-1.5"><MapPin size={13} className="text-gold" />{s.location}</p>
                      {s.outcome && <p className="mt-4 text-[12px] font-semibold tracking-wide uppercase text-gold">{s.outcome}</p>}
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal>
            <div className="mt-12 border border-[#e8e0d5] bg-cream p-8 text-center text-[15px] text-muted max-w-4xl mx-auto">
              <p><span className="font-semibold text-ink">A note on consent:</span> CATHYS Foundation obtains consent before publishing any identifiable beneficiary information, photographs, or personal stories.</p>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}






