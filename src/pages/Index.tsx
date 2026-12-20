
import Layout from '@/components/Layout';
import Hero from '@/components/home/Hero';
import About from '@/components/home/About';
import Process from '@/components/home/Process';
import Services from '@/components/home/Services';
import Gallery from '@/components/home/Gallery';
import Testimonials from '@/components/home/Testimonials';
import Contact from '@/components/home/Contact';
import { usePageMeta } from '@/hooks/use-page-meta';

const Index = () => {
  usePageMeta(
    'Design by Aarav | Interior Designer in Noida & Delhi NCR',
    'Design by Aarav is an interior design studio in Sector 62, Noida, creating homes, offices and hospitality spaces across Delhi NCR. Book a free consultation on WhatsApp.',
    '/',
  );
  return (
    <Layout>
      <Hero />
      <About />
      <Process />
      <Services />
      <Gallery />
      <Testimonials />
      <Contact />
    </Layout>
  );
};

export default Index;
