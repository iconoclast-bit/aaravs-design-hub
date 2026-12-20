import Layout from '@/components/Layout';
import About from '@/components/home/About';
import { usePageMeta } from '@/hooks/use-page-meta';

const AboutPage = () => {
  usePageMeta(
    'About Aarav | Interior Design Studio in Noida',
    'Meet Aarav and the Design by Aarav studio in Noida: our story, design philosophy and the team behind homes and workspaces across Delhi NCR.',
    '/about',
  );
  return (
    <Layout>
      <div className="pt-20">
        <About />
      </div>
    </Layout>
  );
};

export default AboutPage;