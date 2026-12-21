import { useState } from 'react'
import { Calendar, MapPin, ArrowRight } from 'lucide-react'
import { Container, PageHero, SectionHeading, Badge } from '../../components/common/Ui'
import { Reveal, Stagger, StaggerItem } from '../../components/common/Motion'
import { events } from '../../data/siteData'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { api } from '../../api/client'
import { InteractiveCard } from '../../components/premium/InteractiveCard'
import { ImageReveal } from '../../components/premium/ImageReveal'

const regSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(7, 'Phone number is required'),
  eventSlug: z.string().min(1, 'Please select an event'),
})

const input = 'w-full rounded-lg border border-[#ddd3c6] bg-white px-4 py-3.5 text-[15px] text-ink placeholder:text-[#a9a29b] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all'

export default function Events() {
  const [active, setActive] = useState('')
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(regSchema) })
  const onSubmit = async (data) => {
    try { await api.post('/events/register', data) } catch {}
    toast.success('Registration received. We will be in touch with details.')
    reset(); setActive('')
  }
  return (
    <>
      <PageHero eyebrow="Events & News" title="Learn, connect, and grow with us" subtitle="Join our workshops, seminars, and community outreach programmes designed to empower women and strengthen communities." image="https://images.pexels.com/photos/38500515/pexels-photo-38500515.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1600" />
      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Upcoming Events" title="Be part of what's happening" subtitle="Our events bring practical learning, mentorship, and community support to women and girls." />
          <Stagger className="mt-14 grid gap-8 lg:grid-cols-3">
            {events.map((e) => (
              <StaggerItem key={e.slug}>
                <InteractiveCard className="h-full bg-white border border-[#e8e0d5]">
                  <article className="h-full flex flex-col group">
                    <div className="overflow-hidden">
                      <ImageReveal src={e.image} alt={`${e.title} event in Nigeria`} className="h-56" imgClassName="h-56 w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]" />
                    </div>
                    <div className="p-7 flex flex-col flex-1">
                      <Badge>{e.type}</Badge>
                      <h3 className="mt-4 font-heading text-2xl text-primary-dark leading-tight">{e.title}</h3>
                      <div className="mt-4 space-y-1.5 text-[13px] text-muted">
                        <p className="flex items-center gap-2"><Calendar size={14} className="text-gold" />{new Date(e.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                        <p className="flex items-center gap-2"><MapPin size={14} className="text-gold" />{e.location}</p>
                      </div>
                      <p className="mt-4 text-[15px] text-muted leading-relaxed flex-1">{e.description}</p>
                      <button onClick={() => { setActive(e.slug); document.getElementById('event-register')?.scrollIntoView({ behavior: 'smooth' }) }} className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold tracking-wide text-primary self-start hover:text-primary-dark transition-colors">Register for this event <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" /></button>
                    </div>
                  </article>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section id="event-register" className="py-24 sm:py-28 bg-cream scroll-mt-24 border-t border-[#e8e0d5]">
        <Container className="grid gap-14 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <SectionHeading eyebrow="Event Registration" title="Save your place" subtitle="Register your interest for an upcoming event and our team will follow up with confirmation and details." />
            <div className="mt-10 bg-white border border-[#e8e0d5] p-8">
              <h3 className="font-heading text-2xl text-primary-dark">What to expect</h3>
              <ul className="mt-5 space-y-4 text-[15px] text-muted">
                {['Practical, welcoming sessions', 'Guidance from experienced facilitators', 'Connection with other women and mentors', 'Information about ongoing foundation programmes'].map((x) => <li key={x} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />{x}</li>)}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 sm:p-10 border border-[#e8e0d5] space-y-5 shadow-[0_12px_40px_rgba(40,37,45,0.04)]">
              <div><label className="block text-[13px] font-medium text-ink mb-1.5">Full name *</label><input {...register('name')} className={input} placeholder="Your full name" />{errors.name && <p className="mt-1.5 text-xs text-red-700">{errors.name.message}</p>}</div>
              <div><label className="block text-[13px] font-medium text-ink mb-1.5">Email address *</label><input type="email" {...register('email')} className={input} placeholder="you@example.com" />{errors.email && <p className="mt-1.5 text-xs text-red-700">{errors.email.message}</p>}</div>
              <div><label className="block text-[13px] font-medium text-ink mb-1.5">Phone number *</label><input {...register('phone')} className={input} placeholder="Your phone number" />{errors.phone && <p className="mt-1.5 text-xs text-red-700">{errors.phone.message}</p>}</div>
              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Select event *</label>
                <select {...register('eventSlug')} value={active} onChange={(e) => setActive(e.target.value)} className={input}>
                  <option value="">Choose an event</option>
                  {events.map((e) => <option key={e.slug} value={e.slug}>{e.title}</option>)}
                </select>
                {errors.eventSlug && <p className="mt-1.5 text-xs text-red-700">{errors.eventSlug.message}</p>}
              </div>
              <button disabled={isSubmitting} className="w-full rounded-full bg-primary px-6 py-3.5 text-[13px] font-semibold tracking-wide text-white hover:bg-primary-dark transition-all duration-300 disabled:opacity-60">{isSubmitting ? 'Submitting...' : 'Register for Event'}</button>
              <p className="text-xs text-muted text-center leading-relaxed">By registering, you agree to be contacted by CATHYS EMPOWERMENT FOUNDATION about this event.</p>
            </form>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
