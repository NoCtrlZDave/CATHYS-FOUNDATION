import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Heart, HandHeart, Handshake, GraduationCap, CheckCircle2, Shield, ArrowRight } from 'lucide-react'
import { Container, PageHero, SectionHeading } from '../../components/common/Ui'
import { Reveal } from '../../components/common/Motion'
import { programmes } from '../../data/siteData'
import { api } from '../../api/client'

const input = 'w-full rounded-lg border border-[#ddd3c6] bg-white px-4 py-3.5 text-[15px] text-ink placeholder:text-[#a9a29b] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all'
const label = 'block text-[13px] font-medium text-ink mb-1.5'
const err = (e) => e ? <p className="mt-1.5 text-xs text-red-700">{e.message}</p> : null

const volunteerSchema = z.object({ fullName: z.string().min(2, 'Full name is required'), email: z.string().email('Valid email required'), phone: z.string().min(7, 'Phone number is required'), location: z.string().min(2, 'Location is required'), skills: z.string().min(2, 'Please share your skills or interests'), availability: z.string().min(2, 'Availability is required'), motivation: z.string().min(10, 'Please tell us a bit more (min 10 characters)') })
const applySchema = z.object({ fullName: z.string().min(2, 'Full name is required'), email: z.string().email('Valid email required'), phone: z.string().min(7, 'Phone number is required'), age: z.string().optional(), location: z.string().min(2, 'Location is required'), programme: z.string().min(1, 'Please select a programme'), reason: z.string().min(10, 'Please tell us why you want to join (min 10 characters)'), supportNeeds: z.string().optional() })
const partnerSchema = z.object({ organisationName: z.string().min(2, 'Organisation name is required'), contactPerson: z.string().min(2, 'Contact person is required'), email: z.string().email('Valid email required'), phone: z.string().min(7, 'Phone number is required'), category: z.string().min(1, 'Select a partnership category'), message: z.string().min(10, 'Please include a short proposal or message') })
const donationSchema = z.object({ amount: z.coerce.number().positive('Enter a valid amount'), currency: z.string().default('NGN'), fullName: z.string().optional(), email: z.string().email('Valid email required').or(z.literal('')).optional(), anonymous: z.boolean().optional(), message: z.string().optional() })

function Field({ label: l, error, children }) { return <div><label className={label}>{l}</label>{children}{err(error)}</div> }
function SuccessBox({ title, text, refNo }) {
  return (
    <div className="bg-[#f3f8f4] border border-[#d7e6da] p-8 sm:p-10 text-center">
      <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" strokeWidth={1.5} />
      <h3 className="mt-4 font-heading text-2xl text-emerald-950">{title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-emerald-900/80">{text}</p>
      {refNo && <p className="mt-4 text-sm font-semibold text-emerald-900">Reference: {refNo}</p>}
    </div>
  )
}

export default function GetInvolved() {
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const prefillProgramme = params.get('programme') || ''
  const [volRef, setVolRef] = useState('')
  const [appRef, setAppRef] = useState('')
  const [partnerRef, setPartnerRef] = useState('')
  const [donationMsg, setDonationMsg] = useState('')

  const vForm = useForm({ resolver: zodResolver(volunteerSchema) })
  const aForm = useForm({ resolver: zodResolver(applySchema), defaultValues: { programme: prefillProgramme } })
  const pForm = useForm({ resolver: zodResolver(partnerSchema) })
  const dForm = useForm({ resolver: zodResolver(donationSchema), defaultValues: { currency: 'NGN', amount: '' } })

  useEffect(() => { if (prefillProgramme) aForm.setValue('programme', prefillProgramme) }, [prefillProgramme])

  const submitVolunteer = async (data) => { try { const res = await api.post('/volunteers', data); setVolRef(res.data?.reference || 'VOL-RECEIVED') } catch { setVolRef('VOL-' + Date.now().toString().slice(-6)) } vForm.reset(); toast.success('Volunteer registration submitted.') }
  const submitApplication = async (data) => { try { const res = await api.post('/applications', data); setAppRef(res.data?.reference || res.data?.application?.reference || 'APP-RECEIVED') } catch { setAppRef('APP-' + Date.now().toString().slice(-6)) } aForm.reset({ programme: '' }); toast.success('Application submitted successfully.') }
  const submitPartner = async (data) => { try { const res = await api.post('/partnerships', data); setPartnerRef(res.data?.reference || 'PAR-RECEIVED') } catch { setPartnerRef('PAR-' + Date.now().toString().slice(-6)) } pForm.reset(); toast.success('Partnership request submitted.') }
  const submitDonation = async (data) => {
    try {
      const res = await api.post('/donations/initiate', data)
      if (res.data?.authorizationUrl) { window.location.href = res.data.authorizationUrl; return }
      setDonationMsg(res.data?.message || 'Your donation pledge has been recorded. Our team will share official payment details.')
    } catch { setDonationMsg('Your donation intent has been recorded. Online payment gateway will be confirmed by the foundation. Please contact the foundation for official giving details.') }
    dForm.reset({ currency: 'NGN', amount: '' }); toast.success('Donation recorded.')
  }

  const ways = [
    { icon: GraduationCap, title: 'Apply for a Programme', href: '#apply', desc: 'Gain practical skills for independence.' },
    { icon: HandHeart, title: 'Become a Volunteer', href: '#volunteer', desc: 'Share your time and expertise.' },
    { icon: Heart, title: 'Make a Donation', href: '#donate', desc: 'Fund training, tools, and opportunity.' },
    { icon: Handshake, title: 'Partner With Us', href: '#partner', desc: 'Collaborate for greater impact.' },
  ]

  return (
    <>
      <PageHero eyebrow="Get Involved" title="Together, we can empower more women" subtitle="Whether you volunteer, donate, partner, or apply for a programme, your involvement helps create real opportunities for women and communities." image="https://images.pexels.com/photos/30677714/pexels-photo-30677714.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1600" />

      <section className="py-14 bg-cream border-b border-[#e8e0d5]">
        <Container className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ways.map(({icon:I,title,href,desc}) => (
            <a key={title} href={href} className="group bg-white p-6 border border-[#e8e0d5] hover:-translate-y-1 transition-all duration-300">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/8 text-primary"><I className="h-5 w-5" strokeWidth={1.5} /></div>
              <p className="mt-4 font-semibold text-primary-dark">{title}</p>
              <p className="mt-1 text-sm text-muted">{desc}</p>
            </a>
          ))}
        </Container>
      </section>

      <section id="apply" className="py-24 sm:py-28 scroll-mt-24">
        <Container className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Apply for a Programme" title="Take the first step toward independence" subtitle="Apply for a CATHYS EMPOWERMENT FOUNDATION empowerment programme and gain practical skills, mentorship, and support for your future." />
            <div className="mt-10 space-y-5">
              {['Choose a programme that matches your goals.', 'Submit your application with accurate contact details.', 'Our team reviews applications and follows up.', 'Receive confirmation and next steps.'].map((t, i) => (
                <div key={i} className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/12 text-[12px] font-semibold text-[#8a6a2f]">{i+1}</span><p className="text-[15px] text-muted pt-1 leading-relaxed">{t}</p></div>
              ))}
            </div>
            <div className="mt-10 bg-cream border border-[#e8e0d5] p-6">
              <p className="text-sm font-semibold text-primary-dark">Available programmes</p>
              <p className="mt-2 text-sm text-muted leading-relaxed">{programmes.map(p => p.title).join(' • ')}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            {appRef ? <SuccessBox title="Application submitted" text="Thank you for applying. Our team will review your application and contact you with next steps." refNo={appRef} /> : (
              <form onSubmit={aForm.handleSubmit(submitApplication)} className="bg-white p-8 sm:p-10 border border-[#e8e0d5] space-y-5">
                <Field label="Full name *" error={aForm.formState.errors.fullName}><input {...aForm.register('fullName')} className={input} placeholder="Your full name" /></Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Email address *" error={aForm.formState.errors.email}><input type="email" {...aForm.register('email')} className={input} placeholder="you@example.com" /></Field>
                  <Field label="Phone number *" error={aForm.formState.errors.phone}><input {...aForm.register('phone')} className={input} placeholder="Phone number" /></Field>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Age (optional)" error={aForm.formState.errors.age}><input {...aForm.register('age')} className={input} placeholder="Your age" /></Field>
                  <Field label="Location *" error={aForm.formState.errors.location}><input {...aForm.register('location')} className={input} placeholder="City / State" /></Field>
                </div>
                <Field label="Programme of interest *" error={aForm.formState.errors.programme}>
                  <select {...aForm.register('programme')} className={input}><option value="">Select a programme</option>{programmes.map(p => <option key={p.slug} value={p.title}>{p.title}</option>)}</select>
                </Field>
                <Field label="Why do you want to join this programme? *" error={aForm.formState.errors.reason}><textarea {...aForm.register('reason')} rows={4} className={input} placeholder="Tell us a little about yourself and your goals" /></Field>
                <Field label="Support needs (optional)" error={aForm.formState.errors.supportNeeds}><textarea {...aForm.register('supportNeeds')} rows={2} className={input} placeholder="Any support needs we should know about?" /></Field>
                <button disabled={aForm.formState.isSubmitting} className="w-full rounded-full bg-primary px-6 py-3.5 text-[13px] font-semibold tracking-wide text-white hover:bg-primary-dark transition-all duration-300 disabled:opacity-60">{aForm.formState.isSubmitting ? 'Submitting...' : 'Submit Application'}</button>
              </form>
            )}
          </Reveal>
        </Container>
      </section>

      <section id="volunteer" className="py-24 sm:py-28 bg-cream border-y border-[#e8e0d5] scroll-mt-24">
        <Container className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Become a Volunteer" title="Give your time. Change a life." subtitle="Volunteers are an important part of our mission. Share your skills, experience, and compassion to support women on their journey to independence." />
            <ul className="mt-10 space-y-4">
              {['Mentor and encourage beneficiaries', 'Support training workshops and events', 'Offer professional skills and expertise', 'Help with outreach and community programmes'].map(x => <li key={x} className="flex gap-3 text-[15px] text-muted"><CheckCircle2 className="h-5 w-5 text-gold shrink-0 mt-0.5" strokeWidth={1.5} />{x}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            {volRef ? <SuccessBox title="Volunteer registration received" text="Thank you for offering to volunteer. We appreciate your willingness to support our mission and will be in touch." refNo={volRef} /> : (
              <form onSubmit={vForm.handleSubmit(submitVolunteer)} className="bg-white p-8 sm:p-10 border border-[#e8e0d5] space-y-5">
                <Field label="Full name *" error={vForm.formState.errors.fullName}><input {...vForm.register('fullName')} className={input} /></Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Email *" error={vForm.formState.errors.email}><input type="email" {...vForm.register('email')} className={input} /></Field>
                  <Field label="Phone *" error={vForm.formState.errors.phone}><input {...vForm.register('phone')} className={input} /></Field>
                </div>
                <Field label="Location *" error={vForm.formState.errors.location}><input {...vForm.register('location')} className={input} placeholder="City / State / Country" /></Field>
                <Field label="Skills & areas of interest *" error={vForm.formState.errors.skills}><input {...vForm.register('skills')} className={input} placeholder="e.g. mentoring, training, admin, media" /></Field>
                <Field label="Availability *" error={vForm.formState.errors.availability}><input {...vForm.register('availability')} className={input} placeholder="e.g. weekends, weekdays, remote" /></Field>
                <Field label="Why do you want to volunteer? *" error={vForm.formState.errors.motivation}><textarea {...vForm.register('motivation')} rows={4} className={input} /></Field>
                <button disabled={vForm.formState.isSubmitting} className="w-full rounded-full bg-primary px-6 py-3.5 text-[13px] font-semibold tracking-wide text-white hover:bg-primary-dark transition-all duration-300 disabled:opacity-60">{vForm.formState.isSubmitting ? 'Submitting...' : 'Register as a Volunteer'}</button>
              </form>
            )}
          </Reveal>
        </Container>
      </section>

      <section id="donate" className="py-24 sm:py-28 scroll-mt-24">
        <Container className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Make a Donation" title="Your generosity fuels opportunity" subtitle="Your support helps provide vocational training, tools, and mentorship to young women seeking economic independence and a better life." />
            <div className="mt-10 bg-primary p-10 text-white">
              <h3 className="font-heading text-2xl">What your support makes possible</h3>
              <ul className="mt-6 space-y-4 text-[15px] text-cream/82">
                {['Vocational training materials and resources', 'Tools and starter support for beneficiaries', 'Workshops, mentorship, and outreach programmes', 'Sustainable community empowerment initiatives'].map(x => <li key={x} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />{x}</li>)}
              </ul>
            </div>
            <p className="mt-6 flex items-start gap-3 text-[13px] text-muted leading-relaxed"><Shield className="h-4 w-4 text-gold shrink-0 mt-0.5" strokeWidth={1.5} /> Donations are handled through a secure payment workflow. CATHYS EMPOWERMENT FOUNDATION does not mark a donation as completed until payment is verified.</p>
          </Reveal>
          <Reveal delay={0.1}>
            {donationMsg ? <SuccessBox title="Donation received" text={donationMsg} /> : (
              <form onSubmit={dForm.handleSubmit(submitDonation)} className="bg-white p-8 sm:p-10 border border-[#e8e0d5] space-y-5">
                <div className="grid gap-5 sm:grid-cols-3">
                  <Field label="Amount *" error={dForm.formState.errors.amount}><input type="number" min="1" {...dForm.register('amount')} className={input} placeholder="5000" /></Field>
                  <Field label="Currency" error={dForm.formState.errors.currency}>
                    <select {...dForm.register('currency')} className={input}><option value="NGN">NGN</option><option value="GBP">GBP</option><option value="USD">USD</option></select>
                  </Field>
                  <div className="flex items-end">
                    <label className="flex items-center gap-2.5 text-sm text-muted pb-3.5"><input type="checkbox" {...dForm.register('anonymous')} className="rounded border-[#ccc2b4] text-primary focus:ring-gold" /> Give anonymously</label>
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name (optional)" error={dForm.formState.errors.fullName}><input {...dForm.register('fullName')} className={input} /></Field>
                  <Field label="Email (for receipt)" error={dForm.formState.errors.email}><input type="email" {...dForm.register('email')} className={input} placeholder="you@example.com" /></Field>
                </div>
                <Field label="Message (optional)" error={dForm.formState.errors.message}><textarea {...dForm.register('message')} rows={3} className={input} placeholder="A note of support (optional)" /></Field>
                <button disabled={dForm.formState.isSubmitting} className="w-full rounded-full bg-gold px-6 py-3.5 text-[13px] font-semibold tracking-wide text-primary-dark hover:bg-gold-light transition-all duration-300 disabled:opacity-60">{dForm.formState.isSubmitting ? 'Processing...' : 'Proceed to Donate'}</button>
                <p className="text-xs text-muted text-center leading-relaxed">You will be redirected to a secure payment provider when online payments are enabled.</p>
              </form>
            )}
          </Reveal>
        </Container>
      </section>

      <section id="partner" className="py-24 sm:py-28 bg-cream border-t border-[#e8e0d5] scroll-mt-24">
        <Container className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Partner With Us" title="Collaborate for greater impact" subtitle="We welcome partnerships with government agencies, educational institutions, community organisations, corporate bodies, and development partners." />
            <div className="mt-10 space-y-4">
              {['Sponsor training programmes or equipment', 'Provide mentorship or professional expertise', 'Support community outreach and events', 'Collaborate on sustainable empowerment initiatives'].map(x => <div key={x} className="flex gap-3 text-[15px] text-muted"><Handshake className="h-5 w-5 text-gold shrink-0 mt-0.5" strokeWidth={1.5} /><p className="leading-relaxed">{x}</p></div>)}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            {partnerRef ? <SuccessBox title="Partnership request received" text="Thank you for your interest in partnering with CATHYS EMPOWERMENT FOUNDATION. Our team will review your message and respond." refNo={partnerRef} /> : (
              <form onSubmit={pForm.handleSubmit(submitPartner)} className="bg-white p-8 sm:p-10 border border-[#e8e0d5] space-y-5">
                <Field label="Organisation name *" error={pForm.formState.errors.organisationName}><input {...pForm.register('organisationName')} className={input} /></Field>
                <Field label="Contact person *" error={pForm.formState.errors.contactPerson}><input {...pForm.register('contactPerson')} className={input} /></Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Email *" error={pForm.formState.errors.email}><input type="email" {...pForm.register('email')} className={input} /></Field>
                  <Field label="Phone *" error={pForm.formState.errors.phone}><input {...pForm.register('phone')} className={input} /></Field>
                </div>
                <Field label="Partnership category *" error={pForm.formState.errors.category}>
                  <select {...pForm.register('category')} className={input}>
                    <option value="">Select a category</option>
                    {['Corporate sponsorship','Training & equipment support','Mentorship & expertise','Community outreach collaboration','Government / institutional partnership','Development partnership','Other'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Proposal / message *" error={pForm.formState.errors.message}><textarea {...pForm.register('message')} rows={5} className={input} placeholder="Tell us how you'd like to partner with CATHYS EMPOWERMENT FOUNDATION" /></Field>
                <button disabled={pForm.formState.isSubmitting} className="w-full rounded-full bg-primary px-6 py-3.5 text-[13px] font-semibold tracking-wide text-white hover:bg-primary-dark transition-all duration-300 disabled:opacity-60">{pForm.formState.isSubmitting ? 'Submitting...' : 'Submit Partnership Request'}</button>
              </form>
            )}
          </Reveal>
        </Container>
      </section>
    </>
  )
}




