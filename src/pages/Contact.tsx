import Layout from '@/components/Layout';
import Contact from '@/components/home/Contact';
import Faq from '@/components/Faq';
import { usePageMeta } from '@/hooks/use-page-meta';

const ContactPage = () => {
  usePageMeta(
    'Contact Design by Aarav | Interior Designer in Sector 62, Noida',
    'Talk to Design by Aarav about your home or office. Visit us in Sector 62, Noida, call or WhatsApp +91 95997 65044 for a free consultation.',
    '/contact',
  );
  return (
    <Layout>
      <Contact headingLevel="h1" />
      <Faq />
    </Layout>
  );
};

export default ContactPage;
