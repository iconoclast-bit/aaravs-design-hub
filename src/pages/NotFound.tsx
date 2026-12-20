import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import { usePageMeta } from '@/hooks/use-page-meta';
import { NAV } from '@/lib/site';

const NotFound = () => {
  usePageMeta('Page not found | Design by Aarav', 'This page does not exist.', '/404');
  return (
    <Layout>
      <section className="band">
        <div className="shell max-w-2xl">
          <h1 className="display">This room is not on the plan</h1>
          <p className="lede mt-6">The page you were looking for has moved or never existed. These will take you somewhere useful.</p>
          <div className="mt-10 flex flex-wrap gap-2">
            <Link to="/" className="btn btn-primary">Home</Link>
            {NAV.map((n) => (
              <Link key={n.path} to={n.path} className="btn btn-secondary">{n.title}</Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
