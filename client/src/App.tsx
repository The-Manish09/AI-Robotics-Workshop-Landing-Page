import Header from './components/Header'
import Hero from './components/Hero'
import WorkshopDetails from './components/WorkshopDetails'
import LearningOutcomes from './components/LearningOutcomes'
import FAQ from './components/FAQ'
import EnrollSection from './components/EnrollSection'
import Footer from './components/Footer'

function App() {
  const scrollToEnroll = () => {
    document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-white">
      <Header onEnrollClick={scrollToEnroll} />
      <main>
        <Hero onEnrollClick={scrollToEnroll} />
        <WorkshopDetails />
        <LearningOutcomes />
        <FAQ />
        <EnrollSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
