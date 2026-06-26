import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import About from '@/components/About';
import FAQ from '@/components/FAQ';
import Testimonials from '@/components/Testimonials';
import Blog from '@/components/Blog';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <FAQ />
      <Testimonials />
      <Blog />
    </>
  );
}