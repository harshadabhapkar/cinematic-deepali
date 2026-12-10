import { BrowserRouter, Route, Routes } from 'react-router'
import ContactUs from './components/ContactUs.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './components/HomePage.jsx'
import Navbar from './components/Navbar.jsx'
import OurFlims from './components/OurFlims.jsx'
import Services from './components/Services.jsx'
import './App.css'

const LandingPage = () => (
  <>
    <Navbar />
    <main>
      <HomePage />
      <Services />
      <OurFlims />
      <ContactUs />
    </main>
    <Footer email="mulikdeepali05@gmail.com" />
  </>
)

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<LandingPage />} />
    </Routes>
  </BrowserRouter>
)

export default App
