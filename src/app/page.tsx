import Nav from '@/src/app/components/Nav'
import Hero from '@/src/app/components/Hero'
import WhyQuit from '@/src/app/components/WhyQuit'
import ThePlan from '@/src/app/components/ThePlan'
import Tracker from '@/src/app/components/Tracker'
import Tools from '@/src/app/components/Tools'
import Stories from '@/src/app/components/Stories'
import Resources from '@/src/app/components/Resources'
import Footer from '@/src/app/components/Footer'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <WhyQuit />
      <ThePlan />
      <Tracker />
      <Tools />
      <Stories />
      <Resources />
      <Footer />
    </main>
  )
}
