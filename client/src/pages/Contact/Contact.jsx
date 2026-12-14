import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react'
import { Container, PageHero } from '../../components/common/Ui'
import { Reveal } from '../../components/common/Motion'
import { org } from '../../data/siteData'
import { api } from '../../api/client'

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().optional(),
  subject: z.string().min(2, 'Subject is required'),
  message: z.string().min(10, 'Please enter a message (min 10 characters)'),
})

const input = 'w-full rounded-lg border border-[#ddd3c6] bg-white px-4 py-3.5 text-[15px] text-ink placeholder:text-[#a9a29b] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all'

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) })
  const onSubmit = async (data) => { try { await api.post('/contact', data) } catch {} toast.success('Message sent. Thank you for reaching out to CATHYS EMPOWERMENT FOUNDATION.'); reset() }
  return (
    <>
      <PageHero eyebrow="Contact Us" title="We'd love to hear from you" subtitle="Whether you want to apply, volunteer, partner, or learn more about our work, reach out and we'll get back to you." image="https://images.pexels.com/photos/33107901/pexels-photo-33107901.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1600" />
      <section className="py-24 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4 space-y-8">
            <div>
              <p className="eyebrow-line inline-flex items-center text-[13px] font-semibold uppercase tracking-[0.24em] text-gold">Get in touch</p>
              <h2 className="mt-5 font-heading text-3xl sm:text-4xl text-primary-dark">Contact information</h2>
              <p className="mt-5 text-[15px] text-muted leading-relaxed">Use the form or the details below to contact CATHYS EMPOWERMENT FOUNDATION. Official contact details will be published by the foundation.</p>
            </div>
            <div className="space-y-5">
              {[
                { icon: MapPin, title: 'Location', lines: ['Amuvi, Arochukwu, Abia State, Nigeria', 'Branch: Umuahia, Abia State, Nigeria'] },
                { icon: Mail, title: 'Email', lines: [org.contact.email || 'To be published by the foundation'] },
                { icon: Phone, title: 'Phone', lines: [org.contact.phone || 'To be published by the foundation'] },
                { icon: Clock, title: 'Response time', lines: ['We aim to respond to enquiries as promptly as possible.'] },
              ].map(({ icon: I, title, lines }) => (
                <div key={title} className="flex gap-4 border-b border-[#e8e0d5] pb-5 last:border-0">
                  <I className="h-5 w-5 text-gold shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div><p className="font-semibold text-primary-dark text-sm">{title}</p>{lines.map((l) => <p key={l} className="text-[15px] text-muted mt-1 leading-relaxed">{l}</p>)}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={0.1}>
            <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 sm:p-10 border border-[#e8e0d5] space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div><label className="block text-[13px] font-medium text-ink mb-1.5">Full name *</label><input {...register('name')} className={input} placeholder="Your name" />{errors.name && <p className="mt-1.5 text-xs text-red-700">{errors.name.message}</p>}</div>
                <div><label className="block text-[13px] font-medium text-ink mb-1.5">Email address *</label><input type="email" {...register('email')} className={input} placeholder="you@example.com" />{errors.email && <p className="mt-1.5 text-xs text-red-700">{errors.email.message}</p>}</div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div><label className="block text-[13px] font-medium text-ink mb-1.5">Phone (optional)</label><input {...register('phone')} className={input} placeholder="Phone number" /></div>
                <div><label className="block text-[13px] font-medium text-ink mb-1.5">Subject *</label><input {...register('subject')} className={input} placeholder="How can we help?" />{errors.subject && <p className="mt-1.5 text-xs text-red-700">{errors.subject.message}</p>}</div>
              </div>
              <div><label className="block text-[13px] font-medium text-ink mb-1.5">Message *</label><textarea {...register('message')} rows={7} className={input} placeholder="Write your message here..." />{errors.message && <p className="mt-1.5 text-xs text-red-700">{errors.message.message}</p>}</div>
              <button disabled={isSubmitting} className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-[13px] font-semibold tracking-wide text-white hover:bg-primary-dark transition-all duration-300 disabled:opacity-60"><Send size={15} /> {isSubmitting ? 'Sending...' : 'Send Message'}</button>
              <p className="text-xs text-muted leading-relaxed">We respect your privacy and will only use your information to respond to your enquiry.</p>
            </form>
          </Reveal>
        </Container>
      </section>
      <section className="pb-24">
        <Container>
          <Reveal className="bg-cream border border-[#e8e0d5] p-10 sm:p-14 text-center">
            <p className="eyebrow-line inline-flex items-center text-[13px] font-semibold uppercase tracking-[0.24em] text-gold">Our locations</p>
            <h3 className="mt-5 font-heading text-3xl text-primary-dark">Visit our community locations</h3>
            <p className="mt-4 text-muted">Amuvi, Arochukwu, Abia State, Nigeria &bull; Branch: Umuahia, Abia State, Nigeria</p>
            <p className="mt-2 text-sm text-muted">Map embed will be added when the official address is confirmed by the foundation.</p>
          </Reveal>
        </Container>
      </section>
    </>
  )
}




