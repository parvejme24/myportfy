import AboutMe from '@/components/custom/AboutMe/AboutMe'
import Blog from '@/components/custom/Blog/Blog'
import ContactUs from '@/components/custom/ContactUs/ContactUs'
import ExpertAreas from '@/components/custom/ExpertAreas/ExpertAreas'
import Footer from '@/components/custom/Footer/Footer'
import Hero from '@/components/custom/Hero/Hero'
import MyPortfolio from '@/components/custom/MyPortfolio/MyPortfolio'
import Navbar from '@/components/custom/Navbar/Navbar'
import Testimonial from '@/components/custom/Testimonial/Testimonial'


export default function HomePage() {
  return (
    <div className='container mx-auto max-w-7xl px-5 lg:px-0'>
      <Navbar/>
      <Hero/>
      <AboutMe/>
      <ExpertAreas/>
      <MyPortfolio/>
      <Testimonial/>
      <Blog/>
      <ContactUs/>
      <Footer/>
    </div>
  )
}
