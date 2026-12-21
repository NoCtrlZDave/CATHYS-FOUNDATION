import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import { Container, PageHero, SectionHeading, Btn } from '../../components/common/Ui'
import { Reveal } from '../../components/common/Motion'
import { stories as fallbackStories } from '../../data/siteData'
import { StoryQuoteAccent } from '../../components/illustrations/AnimatedLines'
import { api } from '../../api/client'
import { ImageReveal } from '../../components/premium/ImageReveal'

function StoryFeature({ story, index }) {
  const name = story.name || 'Programme participant'
  const isPlaceholder = /representative/i.test(name)
  const reverse = index % 2 === 1

  return (
    <Reveal>
      <article className="grid gap-0 border border-[#e7ddd0] bg-white lg:grid-cols-12">
        <div className={`relative min-h-[340px] sm:min-h-[440px] lg:min-h-[560px] bg-[#d8cfc2] lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
          <ImageReveal
            src={story.image}
            alt={isPlaceholder ? `${story.programme || 'Programme'} participant portrait` : `${name} portrait`}
            className="absolute inset-0 h-full"
            imgClassName="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f24]/45 via-transparent to-transparent pointer-events-none" />
          <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
            <span className="inline-flex bg-white/92 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary-dark backdrop-blur-sm">
              {story.programme || 'Success Story'}
            </span>
          </div>
        </div>

        <div className={`flex flex-col justify-center p-6 sm:p-8 lg:p-12 lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Story {String(index + 1).padStart(2, '0')}</p>
          <h2 className="mt-4 font-heading text-[2rem] sm:text-[2.6rem] leading-[1.1] text-primary-dark">
            {isPlaceholder ? 'Building confidence through opportunity' : name}
          </h2>
          <p className="mt-3 flex items-center gap-2 text-[13px] text-muted">
            <MapPin size={14} className="text-gold shrink-0" />
            <span>{[story.location, story.programme].filter(Boolean).join(' • ')}</span>
          </p>

          <div className="relative mt-8 overflow-hidden border-l-2 border-gold/50 pl-5 sm:pl-6">
            <div className="pointer-events-none absolute right-0 top-0 hidden w-36 opacity-60 sm:block" aria-hidden="true"><StoryQuoteAccent className="h-auto w-full" /></div>
            <p className="font-heading text-[1.25rem] sm:text-[1.55rem] leading-[1.75] text-ink/85">
              "{story.quote}"
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 border-t border-[#ece4d8] pt-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Participant</p>
              <p className="mt-2 text-[15px] font-semibold text-primary-dark">{name}</p>
              <p className="mt-1 text-[14px] text-muted leading-relaxed">{story.programme || 'Programme participant'}</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Impact</p>
              <p className="mt-2 text-[14px] leading-relaxed text-ink/80">{story.outcome || 'Gaining skills, confidence, and a pathway toward independence.'}</p>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function SuccessStories() {
  const [stories, setStories] = useState(fallbackStories)
  useEffect(() => {
    api.get('/testimonials/public').then((r) => { if (Array.isArray(r.data) && r.data.length) setStories(r.data) }).catch(() => {})
  }, [])

  const [lead, ...rest] = stories

  return (
    <>
      <PageHero
        eyebrow="Success Stories"
        title="Stories of strength, skill, and new beginnings"
        subtitle="Every woman's journey is different, but the heart of it is the same: the confidence that comes from being supported, equipped, and seen."
        image="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1600"
      />

      <section className="py-20 sm:py-28 bg-[#FBF8F3]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Beneficiary Voices"
                title="Real journeys, told with dignity"
                subtitle="These stories reflect the change CATHYS EMPOWERMENT FOUNDATION works to make possible. Personal stories and photographs are shared publicly only with consent."
              />
            </div>
            <Reveal className="lg:col-span-5">
              <div className="border border-[#e7ddd0] bg-white p-6 sm:p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">A note on consent</p>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  CATHYS EMPOWERMENT FOUNDATION obtains consent before publishing any identifiable beneficiary information, photographs, or personal stories. Representative placeholders are used where verified stories are not yet available.
                </p>
              </div>
            </Reveal>
          </div>

          {lead && (
            <div className="mt-12 sm:mt-16">
              <StoryFeature story={lead} index={0} />
            </div>
          )}

          {rest.length > 0 && (
            <div className="mt-10 sm:mt-14 space-y-10 sm:space-y-14">
              {rest.map((s, i) => (
                <StoryFeature key={s._id || `${s.name}-${i}`} story={s} index={i + 1} />
              ))}
            </div>
          )}
        </Container>
      </section>

      <section className="relative overflow-hidden bg-primary-dark py-20 sm:py-24 text-white">
        <img src="https://images.pexels.com/photos/29640442/pexels-photo-29640442.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1600" alt="Women collaborating during a training session" className="absolute inset-0 h-full w-full object-cover opacity-12" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a0f24] via-primary-dark/95 to-primary-dark/80" />
        <Container className="relative">
          <div className="max-w-3xl">
            <Reveal>
              <p className="eyebrow-line inline-flex items-center text-[13px] font-semibold uppercase tracking-[0.24em] text-gold-light">Be part of the next story</p>
              <h2 className="mt-5 font-heading text-[clamp(2rem,5vw,3.4rem)] font-semibold leading-[1.1]">Your support helps more women build independent futures.</h2>
              <p className="mt-6 max-w-2xl text-lg text-cream/80 leading-relaxed">When women gain access to skills, mentorship, and opportunity, the impact is felt in families, businesses, and communities.</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Btn to="/get-involved#donate" variant="gold">Support Our Mission</Btn>
                <Link to="/programmes" className="inline-flex items-center gap-2 self-center text-[13px] font-semibold tracking-wide text-cream/85 hover:text-white transition-colors">
                  Explore our programmes <ArrowRight size={15} />
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  )
}
