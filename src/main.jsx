import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Jobs from './pages/Jobs/Jobs'
// import Navbar from './components/Navbar/Navbar'
// import Hero from './components/Hero/Hero'
// // import JobCard from './components/JobCard/JobCard'
// import FeaturedJobs from './components/FeaturedJobs/FeaturedJobs'
// import PopularCategories from './components/PopularCategories/PopularCategories'
// import TopCompanies from './components/TopCompanies/TopCompanies'
// import Newsletter from './components/Newsletter/Newsletter'
// import Footer from './components/Footer/Footer'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Navbar />
    <Hero />
    <JobCard />
    <FeaturedJobs />
    <PopularCategories />
    <TopCompanies />
    <Newsletter />
    <Footer /> */}
    <Jobs />
  </StrictMode>,
)
