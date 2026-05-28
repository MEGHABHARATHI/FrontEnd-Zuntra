import { useState } from 'react'
import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'
import MouseGlow from './components/MouseGlow'
import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import LiveTicker from './components/LiveTicker'
import MembershipSection from './sections/MembershipSection'
import FeaturesSection from './sections/FeaturesSection'
import SecuritySection from './sections/SecuritySection'
import CardBuilderSection from './sections/CardBuilderSection'
import AppDownloadSection from './sections/AppDownloadSection'
import Footer from './components/Footer'
import { motion, AnimatePresence } from 'framer-motion'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      {!loaded && (
        <LoadingScreen onComplete={() => setLoaded(true)} />
      )}

      <AnimatePresence>
        {loaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
          >
            <CustomCursor />
            <MouseGlow />

            <div className="relative bg-black min-h-screen">
              <Navbar />

              <main>
                <HeroSection />
                <LiveTicker />
                <MembershipSection />
                <FeaturesSection />
                <SecuritySection />
                <CardBuilderSection />
                <AppDownloadSection />
              </main>

              <Footer />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}