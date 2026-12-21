import Layout from '@/components/Layout';
import Hero from '@/components/home/Hero';
import Intro from '@/components/motion/Intro';
import ScrollBand from '@/components/home/ScrollBand';
import Journey from '@/components/home/Journey';
import About from '@/components/home/About';
import Process from '@/components/home/Process';
import Services from '@/components/home/Services';
import LiveUpdates from '@/components/home/LiveUpdates';
import Gallery from '@/components/home/Gallery';
import SiteFilms from '@/components/home/SiteFilms';
import Testimonials, { SHOW_TESTIMONIALS } from '@/components/home/Testimonials';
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
      <Intro />
      <Hero />
      <Journey />
      <ScrollBand />
      <Gallery />
      <SiteFilms />
      <Services />
      <Process />
      <LiveUpdates />
      <About />
      {SHOW_TESTIMONIALS && <Testimonials />}
      <div className="border-t border-ink/10">
        <Contact />
      </div>
    </Layout>
  );
};

export default Index;
