import { Container, Btn } from '../../components/common/Ui'
import { Reveal } from '../../components/common/Motion'

export default function NotFound() {
  return (
    <Container className="py-28 sm:py-36 text-center">
      <Reveal>
        <p className="text-[13px] font-semibold uppercase tracking-[0.24em] text-gold">404</p>
        <h1 className="mt-4 font-heading text-4xl sm:text-5xl text-primary-dark">Page not found</h1>
        <p className="mt-5 text-muted max-w-md mx-auto leading-relaxed">The page you're looking for doesn't exist or has been moved.</p>
        <div className="mt-10"><Btn to="/" variant="primary">Back to Home</Btn></div>
      </Reveal>
    </Container>
  )
}
