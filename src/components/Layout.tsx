import { ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import MobileContactBar from './MobileContactBar';
import GameLauncher from './games/GameLauncher';
import SmoothScroll from './SmoothScroll';
import CursorLabel from './motion/CursorLabel';
import { useScrollReveals } from '@/hooks/use-scroll-reveals';

const Layout = ({ children }: { children: ReactNode }) => {
  const { pathname, hash } = useLocation();
  useScrollReveals(pathname);

  // New page starts at the top; a link with #section lands on it.
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col">
      <SmoothScroll />
      <CursorLabel />
      <Header />
      <main id="main" className="flex-grow">{children}</main>
      <Footer />
      <MobileContactBar />
      {pathname !== '/contact' && <GameLauncher />}
    </div>
  );
};

export default Layout;
