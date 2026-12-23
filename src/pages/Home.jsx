import FeaturedJobs from "../components/FeaturedJobs/FeaturedJobs";
import Hero from "../components/Hero/Hero";
import Navbar from "../components/Navbar/Navbar";
import PopularCategories from "../components/PopularCategories/PopularCategories";
import TopCompanies from "../components/TopCompanies/TopCompanies";
import Newsletter from "../components/Newsletter/Newsletter";
import Footer from "../components/Footer/Footer";

function Home() {
    return(
        <>
        <Navbar />
        <main>
            <Hero />
            <FeaturedJobs />
            <PopularCategories />
            <TopCompanies />
            <Newsletter />
        </main>
        <Footer />
        </>
    )
}
export default Home;